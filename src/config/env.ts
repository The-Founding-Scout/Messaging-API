import dotenv from "dotenv";
dotenv.config();


const port = process.env.PORT;

const apiKeyGeneral = process.env.API_KEY_GENERAL;
const apiKeyWeb = process.env.API_KEY_WEB;
const apiKeyMobile = process.env.API_KEY_MOBILE;

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM;

const clientOrigin = process.env.CLIENT_ORIGIN;

const jwtSecret = process.env.ACCESS_TOKEN_SECRET;
const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;

const resetCodeSecret = process.env.RESET_CODE_SECRET;

const mongoUri = process.env.MONGODB_URI;
const redisUrl = process.env.REDIS_URL;

const gcpWebClientId = process.env.GOOGLE_CLOUD_WEB_CLIENT_ID;
const gcpAndroidClientId = process.env.GOOGLE_CLOUD_ANDROID_CLIENT_ID;
const gcpIosClientId = process.env.GOOGLE_CLOUD_IOS_CLIENT_ID;

const ownerEmail = process.env.OWNER_EMAIL;
const ownerPassword = process.env.OWNER_PASSWORD;
const ownerUsername = process.env.OWNER_USERNAME;
const ownerDisplayName = process.env.OWNER_DISPLAY_NAME;

const nodeEnv = process.env.NODE_ENV;

if (!["development", "test", "production"].includes(nodeEnv ?? "")) {
  throw new Error("Invalid environment configuration.");
}

export const NODE_ENV = nodeEnv;

function isValidSecret(value: string | undefined): value is string {
  return Boolean(value && /^[a-fA-F0-9]{64}$/.test(value));
}

function isValidClientOrigin(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      url.origin === value &&
      ["http:", "https:"].includes(url.protocol)
    );
  } catch {
    return false;
  }
}

function isValidMongoUri(value: string): boolean {
  try {
    const url = new URL(value);

    return ["mongodb:", "mongodb+srv:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function isValidRedisUri(value: string): boolean {
  try {
    const url = new URL(value);

    return ["redis:", "rediss:"].includes(url.protocol);
  } catch {
    return false;
  }
}

// Validate required configuration.

if (!resendApiKey || !emailFrom) {
  throw new Error("Invalid environment configuration.");
}

if (
  !isValidSecret(apiKeyGeneral) ||
  !isValidSecret(apiKeyWeb) ||
  !isValidSecret(apiKeyMobile) ||
  new Set([apiKeyGeneral, apiKeyWeb, apiKeyMobile]).size !== 3
) {
  throw new Error("Invalid environment configuration.");
}

if (!clientOrigin || !isValidClientOrigin(clientOrigin)) {
  throw new Error("Invalid environment configuration.");
}

if (!isValidSecret(jwtSecret) || !isValidSecret(refreshTokenSecret) || !isValidSecret(resetCodeSecret)) {
  throw new Error("Invalid environment configuration.");
}

if (!mongoUri || !isValidMongoUri(mongoUri)) {
  throw new Error("Invalid environment configuration.");
}

if (!redisUrl || !isValidRedisUri(redisUrl)) {
  throw new Error("Invalid environment configuration.");
}

const parsedPort = Number(port);

if (!port || !Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
  throw new Error("Invalid environment configuration.");
}

if (!gcpWebClientId || !gcpAndroidClientId || !gcpIosClientId) {
  throw new Error("Invalid environment configuration.");
}

if (!ownerEmail || !ownerPassword || !ownerUsername || !ownerDisplayName) {
  throw new Error("Invalid environment configuration.");
}

// Export validated configuration.

export const RESEND_API_KEY = resendApiKey;
export const EMAIL_FROM = emailFrom;

export const API_KEY_GENERAL = apiKeyGeneral;
export const API_KEY_WEB = apiKeyWeb;
export const API_KEY_MOBILE = apiKeyMobile;

export const CLIENT_ORIGIN = clientOrigin;

export const PORT = parsedPort;
export const MONGODB_URI = mongoUri;
export const REDIS_URL = redisUrl;

export const JWT_SECRET = jwtSecret;
export const REFRESH_TOKEN_SECRET = refreshTokenSecret;
export const RESET_CODE_SECRET = resetCodeSecret;

export const GOOGLE_WEB_CLIENT_ID = gcpWebClientId;
export const GOOGLE_ANDROID_CLIENT_ID = gcpAndroidClientId;
export const GOOGLE_IOS_CLIENT_ID = gcpIosClientId;

export const OWNER_EMAIL = ownerEmail.trim().toLowerCase();
export const OWNER_PASSWORD = ownerPassword;
export const OWNER_USERNAME = ownerUsername.trim();
export const OWNER_DISPLAY_NAME = ownerDisplayName.trim();