import { z } from "zod";

export const metricSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  field: z.string().optional(),
  aggregation: z.enum(["sum", "avg", "count", "min", "max", "distinct"]).optional(),
  formula: z.string().optional(),
});

export type MetricInput = z.infer<typeof metricSchema>;
