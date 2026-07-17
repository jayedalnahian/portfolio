import status from "http-status";
import {
  PrismaClientKnownRequestError,
  PrismaClientValidationError,
} from "@prisma/client/runtime/client";
import { TErrorSources } from "./error.interface";

export const handlePrismaError = (
  err: PrismaClientKnownRequestError | PrismaClientValidationError,
) => {
  let errorSources: TErrorSources[] = [];
  let statusCode: number = status.INTERNAL_SERVER_ERROR;
  let message = "Database Error";

  if (err instanceof PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2002": {
        statusCode = status.CONFLICT;
        message = "Unique constraint violation";
        const target = (err.meta?.target as string[]) || [];
        errorSources = target.map((field) => ({
          path: field,
          message: `${field} already exists`,
        }));
        break;
      }
      case "P2025": {
        statusCode = status.NOT_FOUND;
        message = "Record not found";
        errorSources = [
          {
            path: "",
            message: (err.meta?.cause as string) || "Record not found",
          },
        ];
        break;
      }
      case "P2003": {
        statusCode = status.BAD_REQUEST;
        message = "Foreign key constraint failed";
        errorSources = [
          {
            path: "",
            message: "Referenced record does not exist",
          },
        ];
        break;
      }
      default: {
        statusCode = status.INTERNAL_SERVER_ERROR;
        message = err.message;
        errorSources = [
          {
            path: "",
            message: err.message,
          },
        ];
        break;
      }
    }
  }

  if (err instanceof PrismaClientValidationError) {
    statusCode = status.BAD_REQUEST;
    message = "Invalid data provided";
    errorSources = [
      {
        path: "",
        message: err.message,
      },
    ];
  }

  return {
    statusCode,
    message,
    errorSources,
  };
};
