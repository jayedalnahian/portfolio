import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as aboutService from "./service";

export const getAbout = catchAsync(async (_req: Request, res: Response) => {
  const data = await aboutService.getAbout();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "About section retrieved successfully",
    data,
    error: null,
  });
});

export const updateAbout = catchAsync(async (req: Request, res: Response) => {
  const data = await aboutService.updateAbout(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "About section updated successfully",
    data,
    error: null,
  });
});
