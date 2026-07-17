import { prisma } from "../../shared/lib/prisma";
import type { UpdateAboutInput } from "./type";

export async function getAbout() {
  const about = await prisma.aboutSection.findFirst();
  return about;
}

export async function updateAbout(input: UpdateAboutInput) {
  const existing = await prisma.aboutSection.findFirst();

  const data = { content: input.content.trim() };

  if (existing) {
    return prisma.aboutSection.update({ where: { id: existing.id }, data });
  }

  return prisma.aboutSection.create({ data });
}
