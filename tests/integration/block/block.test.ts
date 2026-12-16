
import { beforeEach, describe, expect, it } from "vitest";
import { Types } from "mongoose";

import { api } from "../../helpers/api.js";

import User from "../../../src/models/User.js";
import Block from "../../../src/models/Block.js";

describe("Block integration", () => {
  let blockerId: string;
  let blockedUserId: string;
  let blockerToken: string;
  let blockedUserToken: string;

  async function createAuthenticatedUser(
    username: string,
    email: string,
  ) {
    const password = "Password123!";

    await api
      .post("/auth/register")
      .send({
        username,
        email,
        password,
        displayName: username,
      })
      .expect(201);

    const loginResponse = await api
      .post("/auth/login")
      .send({
        identifier: email,
        password,
      })
      .expect(200);

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("User was not created");
    }

    return {
      id: user._id.toString(),
      token: loginResponse.body.accessToken as string,
    };
  }

  beforeEach(async () => {
    const blocker = await createAuthenticatedUser(
      "blocker",
      "blocker@example.com",
    );

    const blockedUser = await createAuthenticatedUser(
      "blocked",
      "blocked@example.com",
    );

    blockerId = blocker.id;
    blockedUserId = blockedUser.id;
    blockerToken = blocker.token;
    blockedUserToken = blockedUser.token;
  });

  describe("POST /blocks/:id", () => {
    it("should block a user successfully", async () => {
      const response = await api
        .post(`/blocks/${blockedUserId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(201);

      expect(response.body.blockerId).toBe(blockerId);
      expect(response.body.blockedUserId).toBe(blockedUserId);

      const savedBlock = await Block.findOne({
        blockerId,
        blockedUserId,
      });

      expect(savedBlock).not.toBeNull();
      expect(savedBlock?.blockerId.toString()).toBe(blockerId);
      expect(savedBlock?.blockedUserId.toString()).toBe(blockedUserId);
    });

    it("should reject an unauthenticated request", async () => {
      await api
        .post(`/blocks/${blockedUserId}`)
        .expect(401);
    });

    it("should reject blocking the same user twice", async () => {
      await Block.create({
        blockerId,
        blockedUserId,
      });

      await api
        .post(`/blocks/${blockedUserId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(409);
    });

    it("should reject blocking oneself", async () => {
      await api
        .post(`/blocks/${blockerId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(400);
    });

    it("should reject blocking a nonexistent user", async () => {
      const nonexistentUserId = new Types.ObjectId().toString();

      await api
        .post(`/blocks/${nonexistentUserId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(404);
    });

    it("should reject an invalid user ID", async () => {
      await api
        .post("/blocks/invalid-id")
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(400);
    });
  });

  describe("GET /blocks", () => {
    it("should return the authenticated user's blocked users", async () => {
      await Block.create({
        blockerId,
        blockedUserId,
      });

      const response = await api
        .get("/blocks")
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].blockerId).toBe(blockerId);
      expect(response.body[0].blockedUserId._id).toBe(blockedUserId);
      expect(response.body[0].blockedUserId.username).toBe("blocked");
    });

    it("should only return blocks created by the authenticated user", async () => {
      await Block.create({
        blockerId,
        blockedUserId,
      });

      const response = await api
        .get("/blocks")
        .set("Authorization", `Bearer ${blockedUserToken}`)
        .expect(200);

      expect(response.body).toHaveLength(0);
    });

    it("should reject an unauthenticated request", async () => {
      await api
        .get("/blocks")
        .expect(401);
    });
  });

  describe("DELETE /blocks/:id", () => {
    it("should unblock a user successfully", async () => {
      const block = await Block.create({
        blockerId,
        blockedUserId,
      });

      const response = await api
        .delete(`/blocks/${blockedUserId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(200);

      expect(response.body._id).toBe(block.id);

      const deletedBlock = await Block.findOne({
        blockerId,
        blockedUserId,
      });

      expect(deletedBlock).toBeNull();
    });

    it("should reject unblocking a user who is not blocked", async () => {
      await api
        .delete(`/blocks/${blockedUserId}`)
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(404);
    });

    it("should not allow another user to remove someone else's block", async () => {
      await Block.create({
        blockerId,
        blockedUserId,
      });

      await api
        .delete(`/blocks/${blockerId}`)
        .set("Authorization", `Bearer ${blockedUserToken}`)
        .expect(404);

      const existingBlock = await Block.findOne({
        blockerId,
        blockedUserId,
      });

      expect(existingBlock).not.toBeNull();
    });

    it("should reject an invalid user ID", async () => {
      await api
        .delete("/blocks/invalid-id")
        .set("Authorization", `Bearer ${blockerToken}`)
        .expect(400);
    });

    it("should reject an unauthenticated request", async () => {
      await api
        .delete(`/blocks/${blockedUserId}`)
        .expect(401);
    });
  });
});
