import { Router } from "express";
import * as authController from "@/controllers/auth.js";
import * as authSchema from "@/schemas/auth.js";
import * as authRateLimit from "@/middleware/auth-rate-limit.js";
import validate from "@/middleware/validate.js";


const authRouter = Router();

authRouter.post(
  "/register",
  authRateLimit.registerRateLimit,
  validate(authSchema.registerSchema),
  authController.register
);

authRouter.post(
  "/login",
  authRateLimit.loginRateLimit,
  validate(authSchema.loginSchema),
  authController.login
);

authRouter.post(
  "/login/google",
  authRateLimit.loginRateLimit,
  validate(authSchema.googleLoginSchema),
  authController.googleLogin
);

authRouter.post(
  "/refresh",
  authRateLimit.refreshRateLimit,
  validate(authSchema.refreshSchema),
  authController.refresh
);

authRouter.post(
  "/logout",
  validate(authSchema.logoutSchema),
  authController.logout
);

authRouter.post(
  "/forgot-password",
  authRateLimit.forgotPasswordRateLimit,
  validate(authSchema.forgotPasswordSchema),
  authController.forgotPassword,
);

authRouter.post(
  "/verify-reset-code",
  authRateLimit.verifyResetCodeRateLimit,
  validate(authSchema.verifyResetCodeSchema),
  authController.verifyResetCode,
);

authRouter.post(
  "/reset-password",
  validate(authSchema.resetPasswordSchema),
  authController.resetPassword,
);

export default authRouter;