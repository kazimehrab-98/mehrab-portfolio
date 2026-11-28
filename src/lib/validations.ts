import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email").max(120),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  reason: z.enum(["role", "interview", "freelance", "other"]),
  message: z.string().trim().min(20, "A little more detail helps (20+ characters)").max(3000),
  /** Honeypot — real users never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const contactReasons: { value: ContactInput["reason"]; label: string }[] = [
  { value: "role", label: "Full-time role" },
  { value: "interview", label: "Interview scheduling" },
  { value: "freelance", label: "Contract / freelance" },
  { value: "other", label: "Something else" },
];
