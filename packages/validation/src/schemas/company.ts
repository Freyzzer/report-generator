import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(1, "Company name is required").max(255),
  slug: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
});

export type CompanyInput = z.infer<typeof companySchema>;
