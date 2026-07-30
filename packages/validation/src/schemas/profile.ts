import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Invalid email address"),
  role: z.enum(["super_admin", "admin", "manager", "user"]),
});

export type ProfileInput = z.infer<typeof profileSchema>;
