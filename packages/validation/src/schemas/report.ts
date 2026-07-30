import { z } from "zod";

export const reportSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  description: z.string().max(1000).optional(),
  template_id: z.string().uuid().optional(),
  data_source_id: z.string().uuid().optional(),
  frequency: z.enum(["daily", "weekly", "monthly", "quarterly", "yearly"]).optional(),
});

export type ReportInput = z.infer<typeof reportSchema>;
