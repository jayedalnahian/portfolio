import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as heroService from "./service";

export const getHero = catchAsync(async (_req: Request, res: Response) => {
  const data = await heroService.getHero();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Hero section retrieved successfully",
    data,
    error: null,
  });
});

export const updateHero = catchAsync(async (req: Request, res: Response) => {
  const data = await heroService.updateHero(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Hero section updated successfully",
    data,
    error: null,
  });
});
