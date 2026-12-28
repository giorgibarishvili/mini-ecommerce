import type { ErrorRequestHandler } from "express";
import { HttpError } from "./http-error.js";

// Turn all errors into a clean JSON response
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    res.status(error.status).json({ message: error.message });
    return;
  }

  if (error?.type === "entity.parse.failed") {
    res.status(400).json({ message: "Invalid JSON" });
    return;
  }

  // Unexpected error, hide the details from the client
  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
};
