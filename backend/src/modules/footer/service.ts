import { prisma } from "../../shared/lib/prisma";
import type { UpdateFooterInput } from "./type";

export async function getFooter() {
  const footer = await prisma.footerSection.findFirst();
  return footer;
}

export async function updateFooter(input: UpdateFooterInput) {
  const existing = await prisma.footerSection.findFirst();

  const data = {
    copyrightText: input.copyrightText.trim(),
    showFooter: input.showFooter ?? true,
  };

  if (existing) {
    return prisma.footerSection.update({ where: { id: existing.id }, data });
  }

  return prisma.footerSection.create({ data });
}
