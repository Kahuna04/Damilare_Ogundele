import express from "express";
import { apiRouter } from "../routes/index.js";

export const router = express.Router();

router.use("/v1", apiRouter);
