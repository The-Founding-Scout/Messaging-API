type DuplicateKeyError = {
  code: 11000;
  keyPattern?: Record<string, number>;
  keyValue?: Record<string, unknown>;
};

export function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

export function getDuplicateKeyFields(error: unknown): string[] {
  if (!isDuplicateKeyError(error)) {
    return [];
  }

  const duplicateError = error as DuplicateKeyError;

  return Object.keys(
    duplicateError.keyPattern ?? duplicateError.keyValue ?? {}
  );
}