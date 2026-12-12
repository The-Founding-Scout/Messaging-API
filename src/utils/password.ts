import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;
export const MAX_PASSWORD_BYTES = 72;

function validatePasswordLength(password: string): void {
  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    throw new Error("Password exceeds the maximum allowed length.");
  }
}

export async function hashPassword(password: string): Promise<string> {
  validatePasswordLength(password);
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  validatePasswordLength(password);
  return bcrypt.compare(password, hash);
}