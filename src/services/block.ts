import * as blockRepository from "@/repositories/block.js";
import { findById } from "@/repositories/user.js";

import AppError from "@/utils/app-error.js";
import { isDuplicateKeyError } from "@/utils/database-error.js";

export async function blockUser(blockerId: string, blockedUserId: string) {
  if (blockerId === blockedUserId) {
    throw new AppError("You cannot block yourself", 400);
  }

  const user = await findById(blockedUserId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const existingBlock = await blockRepository.exists(
    blockerId,
    blockedUserId,
  );

  if (existingBlock) {
    throw new AppError("You have already blocked this user", 409);
  }

  try {
    return await blockRepository.create(blockerId, blockedUserId);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AppError("You have already blocked this user", 409);
    }

    throw error;
  }
}

export async function unblockUser(blockerId: string, blockedUserId: string) {
  const block = await blockRepository.remove(
    blockerId,
    blockedUserId,
  );

  if (!block) {
    throw new AppError("Block not found", 404);
  }

  return block;
}

export async function getAllBlockedUsers(blockerId: string) {
  return blockRepository.findAllByBlockerId(blockerId);
}
