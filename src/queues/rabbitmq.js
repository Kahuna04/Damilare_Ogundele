import amqplib from "amqplib";
import { config } from "../config/index.js";

const EXCHANGE = "leave";
const REQUESTED = "leave.requested";

export class LeaveQueuePublisher {
  constructor() { this.connection = null; this.channel = null; }
  async init() {
    if (this.channel) return;
    this.connection = await amqplib.connect(config.rabbitmqUrl);
    this.channel = await this.connection.createConfirmChannel();
    await this.channel.assertExchange(EXCHANGE, "topic", { durable: true });
  }
  async publishLeaveRequested(message) {
    await this.init();
    const payload = Buffer.from(JSON.stringify(message));
    const messageId = String(message.id || message.leaveId || `${message.employeeId}:${message.startDate}:${message.endDate}`);
    this.channel.publish(
      EXCHANGE,
      REQUESTED,
      payload,
      { persistent: true, contentType: "application/json", messageId }
    );
    await this.channel.waitForConfirms();
  }
}

export async function createConsumerChannel() {
  const connection = await amqplib.connect(config.rabbitmqUrl);
  const channel = await connection.createChannel();
  await channel.assertExchange(EXCHANGE, "topic", { durable: true });
  const DLX = `${EXCHANGE}.dlx`;
  await channel.assertExchange(DLX, "topic", { durable: true });
  const dlq = await channel.assertQueue("leave_worker.dlq", { durable: true });
  await channel.bindQueue(dlq.queue, DLX, "#");

  const queue = await channel.assertQueue("leave_worker", { durable: true, deadLetterExchange: DLX });
  await channel.bindQueue(queue.queue, EXCHANGE, REQUESTED);
  await channel.prefetch(10);
  return { connection, channel, queue: queue.queue };
}
