import { ZodError, ZodIssue } from "zod";
import { TErrorSources } from "./error.interface";

export const handleZodError = (err: ZodError) => {
  const errorSources: TErrorSources[] = err.issues.map((issue: ZodIssue) => ({
    path: issue.path[issue.path.length - 1],
    message: issue.message,
  }));

  const statusCode = 400;

  return {
    statusCode,
    message: "Validation Error",
    errorSources,
  };
};
