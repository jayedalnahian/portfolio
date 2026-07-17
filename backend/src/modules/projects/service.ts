import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { QueryBuilder } from "../../shared/utils/QueryBuilder";
import type { IQueryParams } from "../../shared/interface/query.interface";
import { MODEL_NAME, SEARCHABLE_FIELDS, FILTERABLE_FIELDS } from "./constant";
import type { CreateProjectInput, UpdateProjectInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.project.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

function clampOrder(value: number): number {
  return Math.max(0, value);
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

async function uniqueSlug(base: string): Promise<string> {
  let slug = base;
  let suffix = 0;
  while (await prisma.project.findUnique({ where: { slug } })) {
    suffix++;
    const truncated = base.slice(0, 76);
    slug = `${truncated}-${suffix}`;
  }
  return slug;
}

export async function createProject(input: CreateProjectInput) {
  const order = input.order ?? (await getNextOrder());
  const clampedOrder = clampOrder(order);

  const rawSlug = generateSlug(input.title);
  const slug = await uniqueSlug(rawSlug);

  await prisma.project.updateMany({
    where: { order: { gte: clampedOrder } },
    data: { order: { increment: 1 } },
  });

  return prisma.project.create({
    data: {
      title: input.title.trim(),
      slug,
      thumbnailUrl: input.thumbnailUrl ?? null,
      techTags: input.techTags ?? [],
      isPublished: input.isPublished ?? true,
      order: clampedOrder,
      detail: input.detail
        ? {
            create: {
              mainTechStack: input.detail.mainTechStack ?? [],
              briefDescription: input.detail.briefDescription,
              liveUrl: input.detail.liveUrl ?? null,
              githubClientUrl: input.detail.githubClientUrl ?? null,
              challengesFaced: input.detail.challengesFaced ?? null,
              futureImprovements: input.detail.futureImprovements ?? null,
            },
          }
        : undefined,
    },
    include: { detail: true },
  });
}

export async function updateProject(id: string, input: UpdateProjectInput) {
  const existing = await assertExists(id);

  const data: Record<string, unknown> = {};
  if (input.title !== undefined) {
    data.title = input.title.trim();
    const rawSlug = generateSlug(input.title);
    if (rawSlug !== existing.slug) {
      data.slug = await uniqueSlug(rawSlug);
    }
  }
  if (input.thumbnailUrl !== undefined) data.thumbnailUrl = input.thumbnailUrl;
  if (input.techTags !== undefined) data.techTags = input.techTags;
  if (input.isPublished !== undefined) data.isPublished = input.isPublished;

  if (input.detail !== undefined) {
    await prisma.projectDetail.upsert({
      where: { projectId: id },
      update: {
        mainTechStack: input.detail.mainTechStack ?? [],
        briefDescription: input.detail.briefDescription,
        liveUrl: input.detail.liveUrl ?? null,
        githubClientUrl: input.detail.githubClientUrl ?? null,
        challengesFaced: input.detail.challengesFaced ?? null,
        futureImprovements: input.detail.futureImprovements ?? null,
      },
      create: {
        projectId: id,
        mainTechStack: input.detail.mainTechStack ?? [],
        briefDescription: input.detail.briefDescription,
        liveUrl: input.detail.liveUrl ?? null,
        githubClientUrl: input.detail.githubClientUrl ?? null,
        challengesFaced: input.detail.challengesFaced ?? null,
        futureImprovements: input.detail.futureImprovements ?? null,
      },
    });
  }

  if (input.order !== undefined) {
    const newOrder = clampOrder(input.order);
    if (newOrder !== existing.order) {
      await prisma.$transaction(async (tx) => {
        if (newOrder > existing.order) {
          await tx.project.updateMany({
            where: { order: { gt: existing.order, lte: newOrder }, id: { not: id } },
            data: { order: { decrement: 1 } },
          });
        } else {
          await tx.project.updateMany({
            where: { order: { gte: newOrder, lt: existing.order }, id: { not: id } },
            data: { order: { increment: 1 } },
          });
        }
        await tx.project.update({ where: { id }, data: { ...data, order: newOrder } });
      });
      return prisma.project.findUnique({ where: { id }, include: { detail: true } });
    }
  }

  return prisma.project.update({
    where: { id },
    data,
    include: { detail: true },
  });
}

export async function deleteProject(id: string) {
  const existing = await assertExists(id);

  await prisma.$transaction(async (tx) => {
    await tx.project.delete({ where: { id } });
    await tx.project.updateMany({
      where: { order: { gt: existing.order } },
      data: { order: { decrement: 1 } },
    });
  });

  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllProjects(queryParams: IQueryParams, publishedOnly = false) {
  const builder = new QueryBuilder(prisma.project, queryParams, {
    searchableFields: SEARCHABLE_FIELDS,
    filterableFields: FILTERABLE_FIELDS,
  })
    .search()
    .filter()
    .paginate()
    .sort();

  if (publishedOnly) {
    builder.where({ isPublished: true } as never);
  }

  return builder.execute();
}

export async function getProjectBySlug(slug: string, publishedOnly = false) {
  const where: Record<string, unknown> = { slug };
  if (publishedOnly) {
    where.isPublished = true;
  }

  const project = await prisma.project.findFirst({
    where,
    include: { detail: true },
  });

  if (!project) {
    throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  }
  return project;
}

export async function getProjectById(id: string) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: { detail: true },
  });
  if (!project) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return project;
}

async function getNextOrder(): Promise<number> {
  const max = await prisma.project.findFirst({
    orderBy: { order: "desc" },
    select: { order: true },
  });
  return (max?.order ?? -1) + 1;
}
