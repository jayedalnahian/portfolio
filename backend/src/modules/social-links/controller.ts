import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as socialLinkService from "./service";

export const getAllItems = catchAsync(async (_req: Request, res: Response) => {
  const data = await socialLinkService.getAllItems();
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Social links retrieved successfully", data, error: null });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await socialLinkService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Social link retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await socialLinkService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Social link created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await socialLinkService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Social link updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await socialLinkService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
