import express, { Application, Request, Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { globalErrorHandler } from "./shared/middleware/globalErrorHandler";
import notFound from "./shared/middleware/notFound";
import { IndexRouter } from "./routes/index";
import { env } from "./config/env";

const app: Application = express();

app.use(
  cors({
    origin: [env.FRONTEND_URL, "http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", IndexRouter);

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ success: true, message: "Server is running" });
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;
