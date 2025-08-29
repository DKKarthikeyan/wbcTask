import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";

export const ForgetPasswordFormSchema = z
  .object({
    userName: z
      .string()
      .min(1, { message: msg.usernameRequired })
      .min(4, { message: msg.usernameTooShort }),

    password: z
      .string()
      .min(1, { message: msg.passwordRequired })
      .min(8, { message: msg.passwordTooShort })
      .max(20, { message: msg.passwordTooLong })
      .regex(pattern.password, msg.passwordPattern),

    confirmPassword: z
      .string()
      .min(1, { message: msg.confirmPasswordRequired }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: msg.passwordMismatch,
    path: ["confirmPassword"],
  });
