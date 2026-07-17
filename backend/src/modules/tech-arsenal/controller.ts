import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as techArsenalService from "./service";

export const getAllItems = catchAsync(async (_req: Request, res: Response) => {
  const data = await techArsenalService.getAllItems();
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Tech arsenal items retrieved successfully", data, error: null });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await techArsenalService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Tech arsenal item retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await techArsenalService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Tech arsenal item created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await techArsenalService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Tech arsenal item updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await techArsenalService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
