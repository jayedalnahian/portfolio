import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { MODEL_NAME } from "./constant";
import type { CreateEducationInput, UpdateEducationInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.education.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createItem(input: CreateEducationInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await prisma.education.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.education.create({
    data: {
      institution: input.institution.trim(),
      degree: input.degree.trim(),
      duration: input.duration.trim(),
      result: input.result ?? null,
      order: clampedOrder,
    },
  });
}

export async function updateItem(id: string, input: UpdateEducationInput) {
  const existing = await assertExists(id);

  const data: Record<string, unknown> = {};
  if (input.institution !== undefined) data.institution = input.institution.trim();
  if (input.degree !== undefined) data.degree = input.degree.trim();
  if (input.duration !== undefined) data.duration = input.duration.trim();
  if (input.result !== undefined) data.result = input.result;

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.education.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.education.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.education.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.education.findUnique({ where: { id } });
    }
  }

  return prisma.education.update({ where: { id }, data });
}

export async function deleteItem(id: string) {
  const existing = await assertExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.education.delete({ where: { id } });
    await tx.education.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllItems() {
  return prisma.education.findMany({ orderBy: { order: "asc" } });
}

export async function getItemById(id: string) {
  return assertExists(id);
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.education.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
