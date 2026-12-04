import { z } from "zod";

export const authSchema = z.object({
  email: z.email().min(6, "Mínimo 6 caracteres"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

export type authSchemaType = z.infer<typeof authSchema>;
