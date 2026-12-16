import Block from "@/models/Block.js";

export function create(blockerId: string, blockedUserId: string) {
  return Block.create({
    blockerId,
    blockedUserId,
  });
}

export function exists(blockerId: string, blockedUserId: string) {
  return Block.exists({
    blockerId,
    blockedUserId,
  });
}

export function findAllByBlockerId(blockerId: string) {
  return Block.find({ blockerId })
    .populate("blockedUserId", "username displayName avatar");
}

export function remove(blockerId: string, blockedUserId: string) {
  return Block.findOneAndDelete({
    blockerId,
    blockedUserId,
  });
}
