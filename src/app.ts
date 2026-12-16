import express from "express";
import morgan from "morgan";
import helmet from "helmet";

import authRouter from "@/routes/auth.js";
import userRouter from "@/routes/user.js";
import friendRequestRouter from "@/routes/friend-request.js";
import friendRouter from "@/routes/friend.js";
import blockRouter from "@/routes/block.js";

import errorMiddleware from "@/middleware/error.js";
import verifyApiKey from "@/middleware/verify-api-key.js";
import rateLimitMiddleware from "@/middleware/rate-limit.js";
import corsMiddleware from "@/middleware/cors.js";


const app = express();
app.set("trust proxy", 1);

// middleware
app.use(helmet());
app.use(corsMiddleware);
app.use(express.json({ limit: "10kb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/health", (req, res) => { res.status(200).json({ status: "ok" }); });

app.use(rateLimitMiddleware);
app.use(verifyApiKey);

// routes
app.get("/", (req, res) => { res.json({ message: "Messaging API is running" }); });
app.use("/auth", authRouter);
app.use("/u", userRouter);
app.use("/friend-request", friendRequestRouter);
app.use("/friends", friendRouter);
app.use("/blocks", blockRouter);

// fallback
app.use(errorMiddleware);

export default app;