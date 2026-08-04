import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError.ts";
import type { ApiResponse } from "../types/apiResponse.ts";

export const globalErrorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Terjadi kesalahan internal pada server";

  const errorResponse: ApiResponse<null> = {
    success: false,
    message: "Application Error",
    error: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  };

  res.status(statusCode).json(errorResponse)
};
