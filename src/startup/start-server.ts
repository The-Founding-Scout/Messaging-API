import app from "@/app.js";
import connectDatabase from "@/config/database.js";
import { PORT } from "@/config/env.js";
import logger from "@/utils/logger.js";

export default async function startServer() {
  try {
    await connectDatabase();

    return app.listen(PORT, () => {
      logger.info({ port: PORT }, "Server started successfully.");
    });
  } catch (error) {
    logger.fatal({ err: error }, "Failed to start the server.");
    throw error;
  }
}