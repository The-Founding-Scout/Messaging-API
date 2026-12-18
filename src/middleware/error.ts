import type { ErrorRequestHandler } from "express";

import AppError from "@/utils/app-error.js";
import logger from "@/utils/logger.js";

const errorMiddleware: ErrorRequestHandler = (error, req, res, _next) => {
  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      logger.error(
        {
          err: error,
          method: req.method,
          path: req.path,
          statusCode: error.statusCode,
        },
        "Application error",
      );
    }

    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  logger.error(
    {
      err: error,
      method: req.method,
      path: req.path,
      statusCode: 500,
    },
    "Unhandled server error",
  );

  return res.status(500).json({
    message: "Internal server error",
  });
};

export default errorMiddleware;
