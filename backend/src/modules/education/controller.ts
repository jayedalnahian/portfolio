import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as educationService from "./service";

export const getAllItems = catchAsync(async (_req: Request, res: Response) => {
  const data = await educationService.getAllItems();
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Education entries retrieved successfully", data, error: null });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await educationService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Education entry retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await educationService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Education entry created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await educationService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Education entry updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await educationService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
