import { Prisma } from "@prisma/client";
import { prisma } from "../../shared/lib/prisma";
import AppError from "../../shared/errors/AppError";
import httpStatus from "http-status";
import { QueryBuilder } from "../../shared/utils/QueryBuilder";
import type { IQueryParams } from "../../shared/interface/query.interface";
import { MODEL_NAME, SEARCHABLE_FIELDS, FILTERABLE_FIELDS } from "./constant";
import type { CreateBlogPostInput, UpdateBlogPostInput } from "./type";

async function assertExists(id: string) {
  const item = await prisma.blogPost.findUnique({ where: { id } });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  return item;
}

export async function createPost(input: CreateBlogPostInput) {
  const existing = await prisma.blogPost.findUnique({ where: { slug: input.slug } });
  if (existing) {
    throw new AppError(httpStatus.CONFLICT, "A post with this slug already exists");
  }

  const data: Prisma.BlogPostCreateInput = {
    title: input.title.trim(),
    slug: input.slug,
    coverImageUrl: input.coverImageUrl ?? null,
    content: input.content,
    tags: input.tags ?? [],
    isPublished: input.isPublished ?? false,
    publishedAt: input.isPublished ? new Date() : null,
  };

  return prisma.blogPost.create({ data });
}

export async function updatePost(id: string, input: UpdateBlogPostInput) {
  const existing = await assertExists(id);

  if (input.slug && input.slug !== existing.slug) {
    const slugExists = await prisma.blogPost.findUnique({ where: { slug: input.slug } });
    if (slugExists) {
      throw new AppError(httpStatus.CONFLICT, "A post with this slug already exists");
    }
  }

  const data: Prisma.BlogPostUpdateInput = {};
  if (input.title !== undefined) data.title = input.title.trim();
  if (input.slug !== undefined) data.slug = input.slug;
  if (input.coverImageUrl !== undefined) data.coverImageUrl = input.coverImageUrl;
  if (input.content !== undefined) data.content = input.content;
  if (input.tags !== undefined) data.tags = input.tags;

  if (input.isPublished !== undefined) {
    data.isPublished = input.isPublished;
    if (input.isPublished && !existing.publishedAt) {
      data.publishedAt = new Date();
    }
  }

  return prisma.blogPost.update({ where: { id }, data });
}

export async function deletePost(id: string) {
  await assertExists(id);
  await prisma.blogPost.delete({ where: { id } });
  return { message: `${MODEL_NAME} deleted successfully` };
}

export async function getAllPosts(queryParams: IQueryParams, publishedOnly = false) {
  const builder = new QueryBuilder(prisma.blogPost, queryParams, {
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

export async function getPostBySlug(slug: string, publishedOnly = false) {
  const where: Record<string, unknown> = { slug };
  if (publishedOnly) {
    where.isPublished = true;
  }

  const post = await prisma.blogPost.findFirst({ where });
  if (!post) {
    throw new AppError(httpStatus.NOT_FOUND, `${MODEL_NAME} not found`);
  }
  return post;
}
