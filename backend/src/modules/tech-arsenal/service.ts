import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { MODEL_NAME } from "./constant";
import type { CreateTechArsenalItemInput, UpdateTechArsenalItemInput } from "./type";

async function assertItemExists(id: string) {
  const item = await prisma.techArsenalItem.findUnique({ where: { id } });
  if (!item) {
    throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  }
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createItem(input: CreateTechArsenalItemInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await prisma.techArsenalItem.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.techArsenalItem.create({
    data: {
      name: input.name.trim(),
      icon: input.icon ?? null,
      category: input.category.trim(),
      order: clampedOrder,
    },
  });
}

export async function updateItem(id: string, input: UpdateTechArsenalItemInput) {
  const existing = await assertItemExists(id);

  const data: Record<string, unknown> = {};
  if (input.name !== undefined) data.name = input.name.trim();
  if (input.icon !== undefined) data.icon = input.icon;
  if (input.category !== undefined) data.category = input.category.trim();

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.techArsenalItem.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.techArsenalItem.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.techArsenalItem.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.techArsenalItem.findUnique({ where: { id } });
    }
  }

  return prisma.techArsenalItem.update({ where: { id }, data });
}

export async function deleteItem(id: string) {
  const existing = await assertItemExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.techArsenalItem.delete({ where: { id } });
    await tx.techArsenalItem.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllItems() {
  return prisma.techArsenalItem.findMany({ orderBy: { order: "asc" } });
}

export async function getItemById(id: string) {
  return assertItemExists(id);
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.techArsenalItem.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
