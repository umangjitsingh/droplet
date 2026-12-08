import { z } from "zod";
import { passwordWithConfirmSchema } from "./passwordSchema";

export const signInZodSchema = passwordWithConfirmSchema.extend({
    identifier: z.email("Enter a valid email address"),
});

export type SignInZod = z.infer<typeof signInZodSchema>;