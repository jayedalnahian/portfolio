import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { MODEL_NAME } from "./constant";
import type { CreateSocialLinkInput, UpdateSocialLinkInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.socialLink.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createItem(input: CreateSocialLinkInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await prisma.socialLink.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.socialLink.create({
    data: {
      platform: input.platform.trim(),
      url: input.url,
      icon: input.icon.trim(),
      order: clampedOrder,
    },
  });
}

export async function updateItem(id: string, input: UpdateSocialLinkInput) {
  const existing = await assertExists(id);

  const data: Record<string, unknown> = {};
  if (input.platform !== undefined) data.platform = input.platform.trim();
  if (input.url !== undefined) data.url = input.url;
  if (input.icon !== undefined) data.icon = input.icon.trim();

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.socialLink.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.socialLink.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.socialLink.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.socialLink.findUnique({ where: { id } });
    }
  }

  return prisma.socialLink.update({ where: { id }, data });
}

export async function deleteItem(id: string) {
  const existing = await assertExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.socialLink.delete({ where: { id } });
    await tx.socialLink.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllItems() {
  return prisma.socialLink.findMany({ orderBy: { order: "asc" } });
}

export async function getItemById(id: string) {
  return assertExists(id);
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.socialLink.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
