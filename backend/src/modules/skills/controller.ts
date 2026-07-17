import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as skillService from "./service";

export const getAllSkills = catchAsync(async (_req: Request, res: Response) => {
  const data = await skillService.getAllSkills();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Skills retrieved successfully",
    data,
    error: null,
  });
});

export const getSkillById = catchAsync(async (req: Request, res: Response) => {
  const data = await skillService.getSkillById(req.params.id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Skill retrieved successfully",
    data,
    error: null,
  });
});

export const createSkill = catchAsync(async (req: Request, res: Response) => {
  const data = await skillService.createSkill(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Skill created successfully",
    data,
    error: null,
  });
});

export const updateSkill = catchAsync(async (req: Request, res: Response) => {
  const data = await skillService.updateSkill(req.params.id as string, req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Skill updated successfully",
    data,
    error: null,
  });
});

export const deleteSkill = catchAsync(async (req: Request, res: Response) => {
  const result = await skillService.deleteSkill(req.params.id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: result.message,
    data: null,
    error: null,
  });
});
