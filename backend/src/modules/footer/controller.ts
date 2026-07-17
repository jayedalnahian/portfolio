import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as footerService from "./service";

export const getFooter = catchAsync(async (_req: Request, res: Response) => {
  const data = await footerService.getFooter();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Footer section retrieved successfully",
    data,
    error: null,
  });
});

export const updateFooter = catchAsync(async (req: Request, res: Response) => {
  const data = await footerService.updateFooter(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Footer section updated successfully",
    data,
    error: null,
  });
});
