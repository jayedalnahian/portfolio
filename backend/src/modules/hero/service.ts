import { prisma } from "../../shared/lib/prisma";
import type { UpdateHeroInput } from "./type";

export async function getHero() {
  const hero = await prisma.heroSection.findFirst();
  return hero;
}

export async function updateHero(input: UpdateHeroInput) {
  const existing = await prisma.heroSection.findFirst();

  const data = {
    name: input.name.trim(),
    designation: input.designation.trim(),
    shortIntro: input.shortIntro.trim(),
    photoUrl: input.photoUrl ?? null,
    resumeUrl: input.resumeUrl ?? null,
  };

  if (existing) {
    return prisma.heroSection.update({ where: { id: existing.id }, data });
  }

  return prisma.heroSection.create({ data });
}
