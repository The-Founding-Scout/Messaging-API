
import { beforeEach, describe, expect, it } from "vitest";

import { api } from "../../helpers/api.js";

import User from "../../../src/models/User.js";
import Conversation from "../../../src/models/Conversation.js";
import ConversationMember from "../../../src/models/ConversationMember.js";


describe("Conversation integration", () => {
  let user1Id: string;
  let user2Id: string;
  let user1Token: string;
  let user2Token: string;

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

  async function createDirectConversation() {
    const friendRequestResponse = await api
      .post("/friend-request")
      .set("Authorization", `Bearer ${user1Token}`)
      .send({ receiverId: user2Id })
      .expect(201);

    const requestId = friendRequestResponse.body.data._id as string;

    await api
      .patch(`/friend-request/${requestId}/accept`)
      .set("Authorization", `Bearer ${user2Token}`)
      .expect(200);

    const directKey = [user1Id, user2Id].sort().join(":");

    const conversation = await Conversation.findOne({
      type: "direct",
      directKey,
    });

    if (!conversation) {
      throw new Error("Direct conversation was not created");
    }

    return conversation;
  }

  beforeEach(async () => {
    const user1 = await createAuthenticatedUser(
      "user1",
      "user1@example.com",
    );

    const user2 = await createAuthenticatedUser(
      "user2",
      "user2@example.com",
    );

    user1Id = user1.id;
    user2Id = user2.id;
    user1Token = user1.token;
    user2Token = user2.token;
  });

  describe("GET /conversations", () => {
    it("should return the authenticated user's conversations", async () => {
      const conversation = await createDirectConversation();

      const response = await api
        .get("/conversations")
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0]._id).toBe(
        conversation._id.toString(),
      );

      expect(response.body.data[0].members).toHaveLength(2);
    });

    it("should return an empty array when the user has no conversations", async () => {
      const response = await api
        .get("/conversations")
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      expect(response.body.data).toEqual([]);
    });

    it("should exclude hidden conversations", async () => {
      const conversation = await createDirectConversation();

      await ConversationMember.findOneAndUpdate(
        {
          conversationId: conversation._id,
          userId: user1Id,
        },
        {
          hiddenAt: new Date(),
        },
      );

      const response = await api
        .get("/conversations")
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      expect(response.body.data).toHaveLength(0);
    });

    it("should not exclude a conversation hidden by another member", async () => {
      const conversation = await createDirectConversation();

      await ConversationMember.findOneAndUpdate(
        {
          conversationId: conversation._id,
          userId: user1Id,
        },
        {
          hiddenAt: new Date(),
        },
      );

      const response = await api
        .get("/conversations")
        .set("Authorization", `Bearer ${user2Token}`)
        .expect(200);

      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0]._id).toBe(
        conversation._id.toString(),
      );
    });

    it("should reject an unauthenticated request", async () => {
      await api
        .get("/conversations")
        .expect(401);
    });
  });

  describe("GET /conversations/:conversationId", () => {
    it("should return a conversation to one of its members", async () => {
      const conversation = await createDirectConversation();

      const response = await api
        .get(`/conversations/${conversation.id}`)
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      expect(response.body.data._id).toBe(
        conversation._id.toString(),
      );

      expect(response.body.data.members).toHaveLength(2);
    });

    it("should reject a user who is not a member", async () => {
      const conversation = await createDirectConversation();

      const thirdUser = await createAuthenticatedUser(
        "user3",
        "user3@example.com",
      );

      await api
        .get(`/conversations/${conversation.id}`)
        .set("Authorization", `Bearer ${thirdUser.token}`)
        .expect(404);
    });

    it("should automatically unhide a hidden conversation", async () => {
      const conversation = await createDirectConversation();

      await ConversationMember.findOneAndUpdate(
        {
          conversationId: conversation._id,
          userId: user1Id,
        },
        {
          hiddenAt: new Date(),
        },
      );

      await api
        .get(`/conversations/${conversation.id}`)
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      const membership = await ConversationMember.findOne({
        conversationId: conversation._id,
        userId: user1Id,
      });

      expect(membership?.hiddenAt).toBeNull();
    });

    it("should reject an invalid conversation ID", async () => {
      await api
        .get("/conversations/invalid-id")
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(400);
    });

    it("should reject an unauthenticated request", async () => {
      const conversation = await createDirectConversation();

      await api
        .get(`/conversations/${conversation.id}`)
        .expect(401);
    });
  });

  describe("PATCH /conversations/:conversationId/hide", () => {
    it("should hide a conversation for the authenticated user", async () => {
      const conversation = await createDirectConversation();

      const response = await api
        .patch(`/conversations/${conversation.id}/hide`)
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      expect(response.body.message).toBe(
        "Conversation hidden successfully",
      );

      const membership = await ConversationMember.findOne({
        conversationId: conversation._id,
        userId: user1Id,
      });

      expect(membership?.hiddenAt).toBeInstanceOf(Date);
    });

    it("should not hide the conversation for other members", async () => {
      const conversation = await createDirectConversation();

      await api
        .patch(`/conversations/${conversation.id}/hide`)
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(200);

      const otherMembership = await ConversationMember.findOne({
        conversationId: conversation._id,
        userId: user2Id,
      });

      expect(otherMembership?.hiddenAt).toBeNull();
    });

    it("should reject a user who is not a member", async () => {
      const conversation = await createDirectConversation();

      const thirdUser = await createAuthenticatedUser(
        "user3",
        "user3@example.com",
      );

      await api
        .patch(`/conversations/${conversation.id}/hide`)
        .set("Authorization", `Bearer ${thirdUser.token}`)
        .expect(404);
    });

    it("should reject an invalid conversation ID", async () => {
      await api
        .patch("/conversations/invalid-id/hide")
        .set("Authorization", `Bearer ${user1Token}`)
        .expect(400);
    });

    it("should reject an unauthenticated request", async () => {
      const conversation = await createDirectConversation();

      await api
        .patch(`/conversations/${conversation.id}/hide`)
        .expect(401);
    });
  });
});
