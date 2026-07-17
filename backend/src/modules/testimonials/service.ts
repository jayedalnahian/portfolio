import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { QueryBuilder } from "../../shared/utils/QueryBuilder";
import type { IQueryParams } from "../../shared/interface/query.interface";
import { MODEL_NAME, SEARCHABLE_FIELDS, FILTERABLE_FIELDS } from "./constant";
import type { CreateTestimonialInput, UpdateTestimonialInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.testimonial.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createItem(input: CreateTestimonialInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await prisma.testimonial.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.testimonial.create({
    data: {
      name: input.name.trim(),
      designation: input.designation ?? null,
      photoUrl: input.photoUrl ?? null,
      message: input.message.trim(),
      rating: input.rating ?? 5,
      order: clampedOrder,
    },
  });
}

export async function updateItem(id: string, input: UpdateTestimonialInput) {
  const existing = await assertExists(id);

  const data: Record<string, unknown> = {};
  if (input.name !== undefined) data.name = input.name.trim();
  if (input.designation !== undefined) data.designation = input.designation;
  if (input.photoUrl !== undefined) data.photoUrl = input.photoUrl;
  if (input.message !== undefined) data.message = input.message.trim();
  if (input.rating !== undefined) data.rating = input.rating;

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.testimonial.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.testimonial.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.testimonial.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.testimonial.findUnique({ where: { id } });
    }
  }

  return prisma.testimonial.update({ where: { id }, data });
}

export async function deleteItem(id: string) {
  const existing = await assertExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.testimonial.delete({ where: { id } });
    await tx.testimonial.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllItems(queryParams: IQueryParams) {
  const result = await new QueryBuilder(prisma.testimonial, queryParams, {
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

async function getNextOrder(): Promise<number> {
  const max = await prisma.testimonial.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
