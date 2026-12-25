import { z } from "zod";

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(3, "Full name must be at least 3 characters"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores"
      ),
    email: z
      .string()
      .email("Please enter a valid email address"),
    dateOfBirth: z
      .string()
      .min(1, "Date of birth is required"),
    gender: z.enum(["male", "female"], {
      errorMap: () => ({ message: "Please select your gender" }),
    }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        "Password must include uppercase, lowercase, number, and special character (e.g. Aa@123456)"
      ),
    rePassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
