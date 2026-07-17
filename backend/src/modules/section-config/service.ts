import { prisma } from "../../shared/lib/prisma";
import type { BatchUpdateInput } from "./type";

export async function getAllConfigs() {
  return prisma.sectionConfig.findMany({ orderBy: { order: "asc" } });
}

export async function batchUpdate(input: BatchUpdateInput) {
  await prisma.$transaction(
    input.map((item) =>
      prisma.sectionConfig.upsert({
        where: { sectionKey: item.sectionKey as never },
        update: {
          isVisible: item.isVisible ?? undefined,
          order: item.order !== undefined ? Math.max(0, item.order) : undefined,
        },
        create: {
          sectionKey: item.sectionKey as never,
          isVisible: item.isVisible ?? true,
          order: item.order ?? 0,
        },
      })
    )
  );

  return prisma.sectionConfig.findMany({ orderBy: { order: "asc" } });
}
