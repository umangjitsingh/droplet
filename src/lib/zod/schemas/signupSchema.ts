import { z } from "zod";
import { passwordWithConfirmSchema } from "./passwordSchema";

export const signupZodSchema = passwordWithConfirmSchema.extend({
    email: z.email("Enter a valid email address"),
});

export type SignupZod = z.infer<typeof signupZodSchema>;