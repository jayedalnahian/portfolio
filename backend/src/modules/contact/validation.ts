import { z } from "zod";

export const updateContactSectionSchema = z.object({
  email: z.string().email("Valid email is required"),
  phoneNumber: z.string().trim().min(1, "Phone number is required"),
  whatsappNumber: z.string().trim().optional().nullable(),
});

export const createSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  message: z.string().trim().min(1, "Message is required").max(2000),
});
