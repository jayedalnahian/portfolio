import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as experienceService from "./service";

export const getAllItems = catchAsync(async (req: Request, res: Response) => {
  const result = await experienceService.getAllItems(req.query as never);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Experience entries retrieved successfully",
    data: result.data,
    meta: result.meta,
    error: null,
  });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await experienceService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Experience entry retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await experienceService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Experience entry created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await experienceService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Experience entry updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await experienceService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
