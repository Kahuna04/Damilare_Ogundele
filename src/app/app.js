import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { router } from "./setupRoutes.js";
import { queueHealth } from "./queueHealth.js";

export const app = express();
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
const limiter = rateLimit({ windowMs: 60 * 1000, max: 120 });
app.use(limiter);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.get("/queue-health", queueHealth);

app.use("/api", router);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message || "Internal Server Error" });
});
