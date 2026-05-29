import { email, z } from "zod";

export const userSchema = z.object({
  username: z.string().min(1, "username is required"),

  email: z.string().min(1, "email is required"),
   password: z.string().min(1, "password is required")

  
});
export const loginSchema = z.object({
  

  email: z.string().min(1, "email is required"),
   password: z.string().min(1, "password is required")

  
});