import amqplib from "amqplib";
import { config } from "../config/index.js";

export async function queueHealth(req, res) {
  try {
    const conn = await amqplib.connect(config.rabbitmqUrl);
    await conn.close();
    res.json({ status: "ok" });
  } catch (e) {
    res.status(503).json({ status: "degraded", error: e.message });
  }
}
