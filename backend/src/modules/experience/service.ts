import { Prisma } from "@prisma/client";
import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { QueryBuilder } from "../../shared/utils/QueryBuilder";
import type { IQueryParams } from "../../shared/interface/query.interface";
import { MODEL_NAME, SEARCHABLE_FIELDS, FILTERABLE_FIELDS } from "./constant";
import type { CreateExperienceInput, UpdateExperienceInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.experience.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createItem(input: CreateExperienceInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await prisma.experience.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.experience.create({
    data: {
      institution: input.institution.trim(),
      role: input.role.trim(),
      startDate: new Date(input.startDate),
      endDate: input.endDate ? new Date(input.endDate) : null,
      description: input.description.trim(),
      order: clampedOrder,
    },
  });
}

export async function updateItem(id: string, input: UpdateExperienceInput) {
  const existing = await assertExists(id);

  const data: Prisma.ExperienceUpdateInput = {};
  if (input.institution !== undefined) data.institution = input.institution.trim();
  if (input.role !== undefined) data.role = input.role.trim();
  if (input.startDate !== undefined) data.startDate = new Date(input.startDate);
  if (input.endDate !== undefined) data.endDate = input.endDate ? new Date(input.endDate) : null;
  if (input.description !== undefined) data.description = input.description.trim();

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.experience.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.experience.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.experience.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.experience.findUnique({ where: { id } });
    }
  }

  return prisma.experience.update({ where: { id }, data });
}

export async function deleteItem(id: string) {
  const existing = await assertExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.experience.delete({ where: { id } });
    await tx.experience.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllItems(queryParams: IQueryParams) {
  const result = await new QueryBuilder(prisma.experience, queryParams, {
    searchableFields: SEARCHABLE_FIELDS,
    filterableFields: FILTERABLE_FIELDS,
  })
    .search()
    .filter()
    .paginate()
    .sort()
    .execute();

  return result;
}

export async function getItemById(id: string) {
  return assertExists(id);
}

export async function updateItemOrder(id: string, order: number) {
  const existing = await assertExists(id);
  const newOrder = clampOrder(order);

  if (newOrder !== existing.order) {
    await prisma.$transaction(async (tx) => {
      if (newOrder > existing.order) {
        await tx.experience.updateMany({
          where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
          data: { order: { decrement: 1 } },
        });
      } else {
        await tx.experience.updateMany({
          where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
          data: { order: { increment: 1 } },
        });
      }
      await tx.experience.update({ where: { id }, data: { order: newOrder } });
    });
  }

  return prisma.experience.findUnique({ where: { id } });
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.experience.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
