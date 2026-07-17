import { Prisma } from "@prisma/client";
import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { MODEL_NAME } from "./constant";
import type { CreateSkillInput, UpdateSkillInput } from "./type";

async function assertSkillExists(id: string) {
  const skill = await prisma.skill.findUnique({ where: { id } });
  if (!skill) {
    throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  }
  return skill;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

export async function createSkill(input: CreateSkillInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  await shiftOrdersUp(clampedOrder);

  const skill = await prisma.skill.create({
    data: {
      name: input.name.trim(),
      icon: input.icon ?? null,
      category: input.category.trim(),
      level: input.level,
      order: clampedOrder,
    },
  });

  return skill;
}

export async function updateSkill(id: string, input: UpdateSkillInput) {
  const existing = await assertSkillExists(id);

  const data: Prisma.SkillUpdateInput = {};

  if (input.name !== undefined) data.name = input.name.trim();
  if (input.icon !== undefined) data.icon = input.icon;
  if (input.category !== undefined) data.category = input.category.trim();
  if (input.level !== undefined) data.level = input.level;

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    const oldOrder = existing.order;

    if (newOrder !== oldOrder) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > oldOrder) {
          await tx.skill.updateMany({
            where: { order: { gt: oldOrder, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.skill.updateMany({
            where: { order: { gte: newOrder, lt: oldOrder }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }

        await tx.skill.update({
          where: { id },
          data: { ...data, order: newOrder },
        });
      });

      return prisma.skill.findUnique({ where: { id } });
    }
  }

  const skill = await prisma.skill.update({ where: { id }, data });
  return skill;
}

export async function deleteSkill(id: string) {
  const existing = await assertSkillExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.skill.delete({ where: { id } });
    await tx.skill.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllSkills() {
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  return skills;
}

export async function getSkillById(id: string) {
  const skill = await assertSkillExists(id);
  return skill;
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.skill.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}

async function shiftOrdersUp(fromOrder: number): Promise<void> {
  await prisma.skill.updateMany({
    where: { order: { gte: fromOrder } },
    data: { order: { increment: 1 } },
  });
}
