import z from "zod";
import { validationMessages as msg } from "../config/validationMessages"; 
import { validationRegex as pattern } from "../config/validationRegex";

export const registerFormSchema = z
  .object({
    userType: z.string().nonempty(msg.userTypeRequired),
    name: z
      .string()
      .min(1, { message: msg.nameRequired })
      .min(4, { message: msg.nameTooShort })
      .regex(pattern.name, msg.nameInvalid),

    userName: z
      .string()
      .min(1, { message: msg.usernameRequired })
      .min(4, { message: msg.usernameTooShort }),

    password: z
      .string()
      .min(1, { message: msg.passwordRequired })
      .min(8, msg.passwordTooShort)
      .max(20, msg.passwordTooLong)
      .regex(pattern.password, msg.passwordPattern),

    confirmPassword: z.string().min(1, msg.confirmPasswordRequired),

    mobileNumber: z
      .string()
      .min(1, { message: msg.mobileRequired })
      .refine((val) => pattern.indianMobileNumber.test(val), {
        message: msg.mobileInvalid,
      }),

    email: z
      .string()
      .min(1, { message: msg.emailRequired })
      .regex(pattern.email, msg.emailInvalid),

    address: z
      .string()
      .min(1, { message: msg.addressRequired })
      .min(10, { message: msg.addressTooShort }),
  })
    .superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "Passwords do not match",
    });
  }

  if (data.userName === data.password) {
    ctx.addIssue({
      code: "custom",
      path: ["password"],
      message: "Password cannot be same as username",
    });
  }
});


