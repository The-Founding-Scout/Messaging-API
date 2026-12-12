export default class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);

    if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
      throw new RangeError("Invalid HTTP error status code");
    }

    this.name = "AppError";
  }
}