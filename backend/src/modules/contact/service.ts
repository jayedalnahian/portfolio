import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { checkRateLimit } from "../../shared/utils/rateLimiter";
import type { UpdateContactSectionInput, CreateSubmissionInput } from "./type";

export async function getContactSection() {
  const section = await prisma.contactSection.findFirst();
  return section;
}

export async function updateContactSection(input: UpdateContactSectionInput) {
  const existing = await prisma.contactSection.findFirst();

  const data = {
    email: input.email,
    phoneNumber: input.phoneNumber.trim(),
    whatsappNumber: input.whatsappNumber ?? null,
  };

  if (existing) {
    return prisma.contactSection.update({ where: { id: existing.id }, data });
  }

  return prisma.contactSection.create({ data });
}

export async function createSubmission(input: CreateSubmissionInput, ip: string) {
  if (!checkRateLimit(ip)) {
    throw new AppError(
      httpStatus.TOO_MANY_REQUESTS,
      "Too many submissions. Please try again later."
    );
  }

  const submission = await prisma.contactSubmission.create({
    data: {
      name: input.name.trim(),
      email: input.email,
      message: input.message.trim(),
    },
  });

  return submission;
}

export async function getSubmissions() {
  const submissions = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
  });
  return submissions;
}
