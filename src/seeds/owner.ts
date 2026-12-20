import mongoose from "mongoose";

import { OWNER_EMAIL, OWNER_PASSWORD, OWNER_USERNAME, OWNER_DISPLAY_NAME } from "@/config/env.js";
import connectDatabase from "@/config/database.js";

import User from "@/models/User.js";

import { hashPassword } from "@/utils/password.js";
import logger from "@/utils/logger.js";


async function seedOwner(): Promise<void> {
  try {
    await connectDatabase();

    const existingOwner = await User.findOne({
      email: OWNER_EMAIL
    });

    if (existingOwner) {
      logger.info("Owner account already exists. Skipping seed.");
      return;
    }

    const passwordHash = await hashPassword(OWNER_PASSWORD);

    await User.create({
      email: OWNER_EMAIL,
      username: OWNER_USERNAME,
      displayName: OWNER_DISPLAY_NAME,
      passwordHash,
    });

    logger.info("Owner account created successfully.");
  } catch (error) {
    logger.error({ error }, "Failed to seed owner account.");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

await seedOwner();