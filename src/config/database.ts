import mongoose from "mongoose";

import { MONGODB_URI } from "./env.js";
import logger from "@/utils/logger.js";

export default async function connectDatabase(
  uri: string = MONGODB_URI,
): Promise<void> {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  logger.info("MongoDB connected successfully.");
}