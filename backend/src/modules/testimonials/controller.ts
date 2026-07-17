import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as testimonialService from "./service";

export const getAllItems = catchAsync(async (req: Request, res: Response) => {
  const result = await testimonialService.getAllItems(req.query as never);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Testimonials retrieved successfully",
    data: result.data,
    meta: result.meta,
    error: null,
  });
});

export const getItemById = catchAsync(async (req: Request, res: Response) => {
  const data = await testimonialService.getItemById(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Testimonial retrieved successfully", data, error: null });
});

export const createItem = catchAsync(async (req: Request, res: Response) => {
  const data = await testimonialService.createItem(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Testimonial created successfully", data, error: null });
});

export const updateItem = catchAsync(async (req: Request, res: Response) => {
  const data = await testimonialService.updateItem(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Testimonial updated successfully", data, error: null });
});

export const deleteItem = catchAsync(async (req: Request, res: Response) => {
  const result = await testimonialService.deleteItem(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
