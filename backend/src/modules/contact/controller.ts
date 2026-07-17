import type { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catchAsync";
import { sendResponse } from "../../shared/utils/sendResponse";
import httpStatus from "http-status";
import * as contactService from "./service";

export const getContactSection = catchAsync(async (_req: Request, res: Response) => {
  const data = await contactService.getContactSection();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact section retrieved successfully",
    data,
    error: null,
  });
});

export const updateContactSection = catchAsync(async (req: Request, res: Response) => {
  const data = await contactService.updateContactSection(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact section updated successfully",
    data,
    error: null,
  });
});

export const createSubmission = catchAsync(async (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const data = await contactService.createSubmission(req.body, ip);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Message sent successfully",
    data,
    error: null,
  });
});

export const getSubmissions = catchAsync(async (_req: Request, res: Response) => {
  const data = await contactService.getSubmissions();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Submissions retrieved successfully",
    data,
    error: null,
  });
});
