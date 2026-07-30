import { z } from "zod";

export const dataSourceSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  type: z.enum(["csv", "excel", "database"]),
});

export type DataSourceInput = z.infer<typeof dataSourceSchema>;

export const dataSourceConnectorSchema = z.object({
  connection_string: z.string().min(1, "Connection string is required"),
  schema: z.string().optional(),
  table: z.string().optional(),
});

export type DataSourceConnectorInput = z.infer<typeof dataSourceConnectorSchema>;
