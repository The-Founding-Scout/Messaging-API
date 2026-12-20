import express from "express";
import request from "supertest";
import { describe, it, expect, beforeEach } from "vitest";

import {
  loginRateLimit,
  registerRateLimit,
  refreshRateLimit,
  forgotPasswordRateLimit,
  verifyResetCodeRateLimit,
  resetAuthRateLimits,
} from "@/middleware/auth-rate-limit.js";

describe("Authentication rate limit middleware", () => {
  const app = express();

  app.use(express.json());

  app.post("/login", loginRateLimit, (req, res) => {
    res.status(req.body.success ? 200 : 401).json({
      message: req.body.success ? "Success" : "Invalid credentials",
    });
  });

  app.post("/google-login", loginRateLimit, (_req, res) => {
    res.status(401).json({ message: "Invalid Google credentials" });
  });

  app.post("/register", registerRateLimit, (_req, res) => {
    res.status(201).json({ message: "Created" });
  });

  app.post("/refresh", refreshRateLimit, (_req, res) => {
    res.status(200).json({ message: "Success" });
  });

  app.post("/forgot-password", forgotPasswordRateLimit, (_req, res) => {
    res.status(200).json({ message: "Reset requested" });
  });

  app.post("/verify-reset-code", verifyResetCodeRateLimit, (_req, res) => {
    res.status(200).json({ message: "Code verified" });
  });

  beforeEach(() => {
    resetAuthRateLimits();
  });

  it("should count failed login attempts but skip successful ones", async () => {
    for (let i = 0; i < 10; i++) {
      const response = await request(app)
        .post("/login")
        .send({ success: true });

      expect(response.status).toBe(200);
    }

    for (let i = 0; i < 10; i++) {
      const response = await request(app)
        .post("/login")
        .send({ success: false });

      expect(response.status).toBe(401);
    }

    const response = await request(app)
      .post("/login")
      .send({ success: false });

    expect(response.status).toBe(429);
    expect(response.body.message).toBe(
      "Too many login attempts. Please try again later.",
    );
  });

  it("should share the login limit with Google login", async () => {
    for (let i = 0; i < 10; i++) {
      const response = await request(app)
        .post(i % 2 === 0 ? "/login" : "/google-login")
        .send({ success: false });

      expect(response.status).toBe(401);
    }

    const response = await request(app)
      .post("/google-login")
      .send({});

    expect(response.status).toBe(429);
  });

  it("should limit registration attempts", async () => {
    for (let i = 0; i < 5; i++) {
      const response = await request(app).post("/register");

      expect(response.status).toBe(201);
    }

    const response = await request(app).post("/register");

    expect(response.status).toBe(429);
    expect(response.body.message).toBe(
      "Too many registration attempts. Please try again later.",
    );
  });

  it("should limit refresh attempts", async () => {
    for (let i = 0; i < 30; i++) {
      const response = await request(app).post("/refresh");

      expect(response.status).toBe(200);
    }

    const response = await request(app).post("/refresh");

    expect(response.status).toBe(429);
    expect(response.body.message).toBe(
      "Too many refresh attempts. Please try again later.",
    );
  });

  it("should limit password reset requests", async () => {
    for (let i = 0; i < 5; i++) {
      const response = await request(app).post("/forgot-password");

      expect(response.status).toBe(200);
    }

    const response = await request(app).post("/forgot-password");

    expect(response.status).toBe(429);
    expect(response.body.message).toBe(
      "Too many password reset requests. Please try again later.",
    );
  });

  it("should limit reset code verification attempts", async () => {
    for (let i = 0; i < 10; i++) {
      const response = await request(app).post("/verify-reset-code");

      expect(response.status).toBe(200);
    }

    const response = await request(app).post("/verify-reset-code");

    expect(response.status).toBe(429);
    expect(response.body.message).toBe(
      "Too many reset code attempts. Please try again later.",
    );
  });
});