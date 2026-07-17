import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../shared/lib/prisma";
import { env } from "../../config/env";
import type { LoginInput } from "./auth.schema";
import type { AuthPayload } from "../../shared/middleware/auth";

function generateAccessToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

function generateRefreshToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) {
    return { error: "Invalid credentials or user not found" as const };
  }

  const valid = await bcrypt.compare(input.password, user.hashedPassword);
  if (!valid) {
    return { error: "Invalid credentials" as const };
  }

  const payload: AuthPayload = { userId: user.id, email: user.email };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken },
  });

  return { accessToken, refreshToken };
}

export async function refresh(token: string) {
  try {
    const payload = jwt.verify(
      token,
      env.JWT_REFRESH_SECRET
    ) as AuthPayload;

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user || user.refreshToken !== token) {
      return { error: "Invalid refresh token" as const };
    }

    const newPayload: AuthPayload = { userId: user.id, email: user.email };
    const accessToken = generateAccessToken(newPayload);
    const newRefreshToken = generateRefreshToken(newPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    return { accessToken, refreshToken: newRefreshToken };
  } catch {
    return { error: "Invalid or expired refresh token" as const };
  }
}

export async function logout(token: string) {
  if (token) {
    const user = await prisma.user.findFirst({
      where: { refreshToken: token },
    });
    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: null },
      });
    }
  }
}
