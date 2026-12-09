import { isHttpError } from "http-errors";
import multer from "multer";

export const errorHandler = (err, req, res, next) => {
  if (isHttpError(err)) {
    return res.status(err.status).json({
      message: err.message,
    });
  }

  if (err instanceof multer.MulterError) {
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return res.status(status).json({
      message: err.message,
    });
  }

  res.status(500).json({
    message: "Something went wrong",
  });
};