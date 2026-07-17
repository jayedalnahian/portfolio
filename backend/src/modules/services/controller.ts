import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as serviceService from "./service";

export const getAllItems = catchAsync(async (_req: Request, res: Response) => {
  const data = await serviceService.getAllItems();
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Services retrieved successfully", data, error: null });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await serviceService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Service retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await serviceService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Service created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await serviceService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Service updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await serviceService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
