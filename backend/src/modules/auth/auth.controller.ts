import { Request, Response } from "express";
import * as authService from "./auth.service";
import type { LoginInput } from "./auth.schema";

export async function login(req: Request, res: Response): Promise<void> {
  const input = req.body as LoginInput;
  const result = await authService.login(input);

  if ("error" in result) {
    res.status(401).json({ error: result.error });
    return;
  }

  res.cookie("refreshToken", result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ accessToken: result.accessToken });
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const token = req.cookies?.refreshToken;
  if (!token) {
    res.status(401).json({ error: "Refresh token required" });
    return;
  }

  const result = await authService.refresh(token);

  if ("error" in result) {
    res.status(401).json({ error: result.error });
    return;
  }

  res.cookie("refreshToken", result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ accessToken: result.accessToken });
}

export async function logout(req: Request, res: Response): Promise<void> {
  const token = req.cookies?.refreshToken;
  await authService.logout(token);

  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
}

export async function me(req: Request, res: Response): Promise<void> {
  res.json({ user: req.user });
}
