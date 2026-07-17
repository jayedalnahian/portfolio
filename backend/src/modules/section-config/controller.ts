import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as sectionConfigService from "./service";

export const getAllConfigs = catchAsync(async (_req: Request, res: Response) => {
  const data = await sectionConfigService.getAllConfigs();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Section configs retrieved successfully",
    data,
    error: null,
  });
});

export const batchUpdate = catchAsync(async (req: Request, res: Response) => {
  const data = await sectionConfigService.batchUpdate(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Section configs updated successfully",
    data,
    error: null,
  });
});
