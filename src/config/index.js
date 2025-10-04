import dotenv from "dotenv";
dotenv.config();
export const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "secret",
    database: process.env.DB_NAME || "wms",
    logging: process.env.DB_LOGGING === "true"
  },
  rabbitmqUrl: process.env.RABBITMQ_URL || "amqp://guest:guest@localhost:5672"
};
