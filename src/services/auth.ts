import mongoose from "mongoose";

import * as userRepository from "@/repositories/user.js";
import * as refreshTokenRepository from "@/repositories/refresh-token.js";
import * as userIdentityRepository from "@/repositories/user-identity.js";

import * as pwd from "@/utils/password.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "@/utils/jwt.js";
import { hashToken } from "@/utils/token-hash.js";
import { verifyGoogleToken } from "@/utils/google-auth.js";
import generateUniqueUsername from "@/utils/unique-username.js";
import AppError from "@/utils/app-error.js";
import { isDuplicateKeyError } from "@/utils/database-error.js";


export async function registerUser(email: string, username: string, password: string, displayName: string) {
  // Checking if the user already exists

  const userExists = await userRepository.existsByEmailOrUsername(email, username);

  if (userExists) throw new AppError("User already exists, try logging in", 409);

  // When the email or the username aren't registered, a new user is created

  const passwordHash = await pwd.hashPassword(password);

  let user;

  try {
    user = await userRepository.create({
      username,
      email,
      passwordHash,
      displayName
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AppError("User already exists, try logging in", 409);
    }

    throw error;
  }
  if (!user) {
    throw new Error("User registration failed.");
  }


  return {
    user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      displayName: user.displayName,
    }

  };
};



export async function loginUser(identifier: string, password: string) {
  // Normalize login identifier
  const normalizedIdentifier = identifier.trim();

  const loginIdentifier = normalizedIdentifier.includes("@")
    ? normalizedIdentifier.toLowerCase()
    : normalizedIdentifier;

  // Find user
  const user = await userRepository.findByLoginIdentifier(loginIdentifier);

  if (!user || !user.passwordHash) {
    throw new AppError("Invalid credentials", 401);
  }

  // Enforce bcrypt's 72-byte password limit
  if (Buffer.byteLength(password, "utf8") > pwd.MAX_PASSWORD_BYTES) {
    throw new AppError("Invalid credentials", 401);
  }

  // Verify password
  const isPasswordValid = await pwd.verifyPassword(
    password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid credentials", 401);
  }

  // Generate tokens
  const accessToken = generateAccessToken(user._id.toString());
  const refreshToken = generateRefreshToken(user._id.toString());

  // Store hashed refresh token
  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);

  await refreshTokenRepository.create({
    userId: user._id.toString(),
    tokenHash,
    expiresAt
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      displayName: user.displayName,
    }
  };
}


export async function googleLogin(idToken: string) {
  // 1. Verify Google ID token
  let googleUser;

  try {
    googleUser = await verifyGoogleToken(idToken);
  } catch {
    throw new AppError("Invalid or expired Google ID token.", 401);
  }

  if (!googleUser.email || googleUser.emailVerified !== true) {
    throw new AppError("Google account must have a verified email.", 401);
  }

  // 2. Find existing Google identity
  const identity = await userIdentityRepository.findByProviderAndProviderUserId(
    "google",
    googleUser.providerUserId
  );

  let user;

  if (identity) {
    user = await userRepository.findById(identity.userId.toString());

    if (!user) {
      throw new Error("Google identity references a non-existent user.");
    }
  } else {
    const email = googleUser.email.toLowerCase().trim();

    // 3. Prevent linking Google to an existing account
    const existingUser = await userRepository.findByEmail(email);

    if (existingUser) {
      throw new AppError(
        "An account with this email already exists. Sign in using your existing method.",
        409
      );
    }

    // 4. Generate a unique username
    const username = await generateUniqueUsername(email);

    // 5. Create user and Google identity atomically
    const session = await mongoose.startSession();

    try {
      await session.withTransaction(async () => {
        user = await userRepository.create({
          username,
          email,
          displayName: googleUser.displayName || username,
          avatar: googleUser.picture || null
        }, session);

        if (!user) {
          throw new Error("Google login failed to retrieve or create a user.");
        }

        await userIdentityRepository.create({
          userId: user._id.toString(),
          provider: "google",
          providerUserId: googleUser.providerUserId
        }, session);
      });
    } catch (error) {
      if (!isDuplicateKeyError(error)) {
        throw error;
      }

      // Another request may have created this Google identity first.
      const racedIdentity =
        await userIdentityRepository.findByProviderAndProviderUserId(
          "google",
          googleUser.providerUserId
        );

      if (racedIdentity) {
        user = await userRepository.findById(
          racedIdentity.userId.toString()
        );


      } else {
        const conflictingUser = await userRepository.findByEmail(email);

        if (conflictingUser) {
          throw new AppError(
            "An account with this email already exists. Sign in using your existing method.",
            409
          );
        }

        throw error;
      }
    } finally {
      await session.endSession();
    }
  }

  // 6. Generate application tokens
  if (!user) {
    throw new Error("Google login failed to retrieve or create a user.");
  }

  const accessToken = generateAccessToken(user._id.toString());
  const refreshToken = generateRefreshToken(user._id.toString());

  // 7. Store hashed refresh token
  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);

  await refreshTokenRepository.create({
    userId: user._id.toString(),
    tokenHash,
    expiresAt
  });

  // 8. Return authentication response
  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      avatar: user.avatar
    }
  };
}




export async function refreshUser(refreshToken: string) {
  const userId = verifyRefreshToken(refreshToken);
  const oldTokenHash = hashToken(refreshToken);

  const session = await mongoose.startSession();

  try {
    let newRefreshToken: string | undefined;

    await session.withTransaction(async () => {
      const oldToken = await refreshTokenRepository.revokeActiveToken(
        oldTokenHash,
        userId,
        session
      );

      if (!oldToken) {
        throw new AppError("Invalid refresh token", 401);
      }

      const replacementToken = generateRefreshToken(userId);
      const newRefreshTokenHash = hashToken(replacementToken);
      const expiresAt = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);

      await refreshTokenRepository.create(
        {
          userId,
          tokenHash: newRefreshTokenHash,
          expiresAt
        },
        session
      );

      newRefreshToken = replacementToken;
    });

    if (!newRefreshToken) {
      throw new Error("Refresh token rotation transaction failed.");
    }

    return {
      accessToken: generateAccessToken(userId),
      refreshToken: newRefreshToken
    };
  } finally {
    await session.endSession();
  }
}


export async function logoutUser(refreshToken: string) {
  const tokenHash = hashToken(refreshToken);

  await refreshTokenRepository.deleteByTokenHash(tokenHash);
}