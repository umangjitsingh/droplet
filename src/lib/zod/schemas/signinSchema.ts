import { z } from "zod";
import { passwordSchema } from "./passwordSchema";

export const signInZodSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: passwordSchema,
});

export type SignInZod = z.infer<typeof signInZodSchema>;
