import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as blogService from "./service";

export const getAllPosts = catchAsync(async (req: Request, res: Response) => {
  const publishedOnly = !req.headers.authorization;
  const result = await blogService.getAllPosts(req.query as never, publishedOnly);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Blog posts retrieved successfully",
    data: result.data,
    meta: result.meta,
    error: null,
  });
});

export const getPostBySlug = catchAsync(async (req: Request, res: Response) => {
  const publishedOnly = !req.headers.authorization;
  const data = await blogService.getPostBySlug(req.params.slug as string, publishedOnly);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Blog post retrieved successfully",
    data,
    error: null,
  });
});

export const createPost = catchAsync(async (req: Request, res: Response) => {
  const data = await blogService.createPost(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Blog post created successfully", data, error: null });
});

export const updatePost = catchAsync(async (req: Request, res: Response) => {
  const data = await blogService.updatePost(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Blog post updated successfully", data, error: null });
});

export const deletePost = catchAsync(async (req: Request, res: Response) => {
  const result = await blogService.deletePost(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
