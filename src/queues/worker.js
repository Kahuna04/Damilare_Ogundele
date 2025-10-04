import { createConsumerChannel } from "./rabbitmq.js";
import { LeaveRequestRepository } from "../repositories/LeaveRequestRepository.js";
import { sequelize } from "../models/sequelize.js";
import crypto from "crypto";
import { calculateLeaveDays, decideLeaveStatus } from "../utils/leaveRules.js";

async function alreadyProcessed(messageId) {
  const [rows] = await sequelize.query("SELECT id FROM processed_messages WHERE id = ?", { replacements: [messageId] });
  return rows.length > 0;
}

async function markProcessed(messageId) {
  await sequelize.query("INSERT INTO processed_messages (id) VALUES (?)", { replacements: [messageId] });
}

export async function startWorker() {
  const { channel, queue } = await createConsumerChannel();
  const repo = new LeaveRequestRepository();

  channel.consume(queue, async (msg) => {
    if (!msg) return;
    const content = JSON.parse(msg.content.toString());
    const messageId = msg.properties.messageId || crypto.createHash("sha256").update(msg.content).digest("hex");

    try {
      if (await alreadyProcessed(messageId)) {
        channel.ack(msg);
        return;
      }

      const days = calculateLeaveDays(content.startDate, content.endDate);
      const status = decideLeaveStatus(days);
      await repo.updateStatus(content.id, status);
      await markProcessed(messageId);
      channel.ack(msg);
    } catch (err) {
      console.error("Error processing message:", err);
      const retries = (msg.properties.headers && msg.properties.headers["x-retries"]) ? (msg.properties.headers["x-retries"] + 1) : 1;
      const maxRetries = 5;
      
      if (retries >= maxRetries) {
        console.error(`Message failed after ${maxRetries} retries, sending to DLQ`);
        channel.nack(msg, false, false);
      } else {
        console.log(`Retrying message (attempt ${retries}/${maxRetries})`);
        const headers = { ...msg.properties.headers, "x-retries": retries };
        channel.publish("leave", "leave.requested", msg.content, { 
          ...msg.properties, 
          headers,
          persistent: true 
        });
        channel.ack(msg);
      }
    }
  }, { noAck: false });
}

if (process.env.WORKER === "true") {
  startWorker().catch(err => { console.error(err); process.exit(1); });
}
