import type { Server } from "node:http";
import mongoose from "mongoose";

import app from "@/app.js";
import connectDatabase from "@/config/database.js";
import { connectRedis, disconnectRedis } from "@/config/redis.js";
import { PORT } from "@/config/env.js";
import logger from "@/utils/logger.js";


export default async function startServer(): Promise<Server> {
  try {
    await connectDatabase();

    try {
      await connectRedis();
    } catch (error) {
      logger.error(
        { err: error },
        "Redis connection failed. Continuing without cache."
      );
    }

    const server = app.listen(PORT, () => {
      logger.info({ port: PORT }, "Server started successfully.");
    });

    const shutdown = (signal: string) => {
      logger.info({ signal }, "Shutdown signal received.");

      server.close(async (error) => {
        if (error) {
          logger.error({ err: error }, "Failed to close HTTP server.");
          process.exit(1);
        }

        try {
          await Promise.all([
            mongoose.disconnect(),
            disconnectRedis(),
          ]);

          logger.info("Application shut down successfully.");
          process.exit(0);
        } catch (error) {
          logger.fatal({ err: error }, "Failed to shut down application.");
          process.exit(1);
        }
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));

    return server;
  } catch (error) {
    logger.fatal({ err: error }, "Failed to start the server.");
    throw error;
  }
}
