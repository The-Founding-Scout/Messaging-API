import express from "express";
import request from "supertest";
import { describe, it, expect } from "vitest";

import verifyApiKey from "@/middleware/verify-api-key.js";
import {
  API_KEY_GENERAL,
  API_KEY_WEB,
  API_KEY_MOBILE,
} from "@/config/env.js";

const app = express();

app.use(verifyApiKey);

app.get("/", (req, res) => {
  res.json({ clientType: req.clientType });
});

describe("API key middleware", () => {
  it.each([
    [API_KEY_GENERAL, "general"],
    [API_KEY_WEB, "web"],
    [API_KEY_MOBILE, "mobile"],
  ])("should accept the %s key and identify the client", async (apiKey, clientType) => {
    const response = await request(app)
      .get("/")
      .set("x-api-key", apiKey);

    expect(response.status).toBe(200);
    expect(response.body.clientType).toBe(clientType);
  });

  it("should reject requests without an API key", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid or missing API key");
  });

  it("should reject requests with an invalid API key", async () => {
    const response = await request(app)
      .get("/")
      .set("x-api-key", "invalid-key");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid or missing API key");
  });
});
