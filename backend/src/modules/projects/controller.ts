import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as projectService from "./service";

export const getAllProjects = catchAsync(async (req: Request, res: Response) => {
  const publishedOnly = !req.headers.authorization;
  const result = await projectService.getAllProjects(req.query as never, publishedOnly);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Projects retrieved successfully",
    data: result.data,
    meta: result.meta,
    error: null,
  });
});

export const getProjectBySlug = catchAsync(async (req: Request, res: Response) => {
  const publishedOnly = !req.headers.authorization;
  const data = await projectService.getProjectBySlug(req.params.slug as string, publishedOnly);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Project retrieved successfully",
    data,
    error: null,
  });
});

export const getProjectById = catchAsync(async (req: Request, res: Response) => {
  const data = await projectService.getProjectById(req.params.id as string);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Project retrieved successfully",
    data,
    error: null,
  });
});

export const createProject = catchAsync(async (req: Request, res: Response) => {
  const data = await projectService.createProject(req.body);
  sendResponse(res, { statusCode: httpStatus.CREATED, success: true, message: "Project created successfully", data, error: null });
});

export const updateProject = catchAsync(async (req: Request, res: Response) => {
  const data = await projectService.updateProject(req.params.id as string, req.body);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: "Project updated successfully", data, error: null });
});

export const deleteProject = catchAsync(async (req: Request, res: Response) => {
  const result = await projectService.deleteProject(req.params.id as string);
  sendResponse(res, { statusCode: httpStatus.OK, success: true, message: result.message, data: null, error: null });
});
