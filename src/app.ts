import express from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";

import authRouter from "@/routes/auth.js";
import userRouter from "@/routes/user.js";
import friendRequestRouter from "@/routes/friend-request.js";
import friendRouter from "@/routes/friend.js";
import blockRouter from "@/routes/block.js";
import conversationRouter from "@/routes/conversation.js";

import errorMiddleware from "@/middleware/error.js";
import verifyApiKey from "@/middleware/verify-api-key.js";
import rateLimitMiddleware from "@/middleware/rate-limit.js";
import corsMiddleware from "@/middleware/cors.js";

import logger from "@/utils/logger.js";

const app = express();

app.set("trust proxy", 1);

// HTTP logging
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) { return { id: req.id, method: req.method, url: req.url?.split("?")[0], }; },
      res(res) { return { statusCode: res.statusCode, }; },
    },
    customLogLevel(_req, res, err) {
      if (err) return "error";
      if (res.statusCode >= 500) return "warn";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
  }),
);

// middleware
app.use(helmet());
app.use(corsMiddleware);
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_req, res) => { res.status(200).json({ status: "ok" }); });

app.use(rateLimitMiddleware);
app.use(verifyApiKey);

// routes
app.get("/", (_req, res) => { res.json({ message: "Messaging API is running" }); });

app.use("/auth", authRouter);
app.use("/u", userRouter);
app.use("/friend-request", friendRequestRouter);
app.use("/friends", friendRouter);
app.use("/blocks", blockRouter);
app.use("/conversations", conversationRouter);

// fallback
app.use(errorMiddleware);

export default app;