import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";

export const customerFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: msg.nameRequired })
    .min(4, { message: msg.nameTooShort })
    .regex(pattern.name, msg.nameInvalid),

  userName: z
    .string()
    .min(1, { message: msg.usernameRequired })
    .min(4, { message: msg.usernameTooShort }),

  email: z
    .string()
    .min(1, { message: msg.emailRequired })
    .regex(pattern.email, msg.emailInvalid),

  phoneNumber: z
    .string()
    .min(1, { message: msg.mobileRequired })
    .refine((val) => pattern.indianMobileNumber.test(val), {
      message: msg.mobileInvalid,
    }),

  gstNumber: z
    .string()
    .optional()
    .refine((val) => !val || pattern.GST.test(val), {
      message: msg.gstInvalid,
    }),

  taxTypeId: z.number({
    message: msg.taxTypeRequired,
  }),

  alternateNumber: z
    .string()
    .optional()
    .refine((val) => !val || pattern.indianMobileNumber.test(val), {
      message: msg.mobileInvalid,
    }),

  dateOfBirth: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const today = new Date();
        const inputDate = new Date(val);
        return inputDate < today;
      },
      {
        message: msg.dobInvalid,
      }
    ),

  weddingDate: z.string(),

  sendSms: z.boolean(),
  sendEmail: z.boolean(),
  sendWhatsapp: z.boolean(),
  lockoutEnabled: z.boolean(),

  isActive: z.boolean(),
  isVerfied: z.boolean(),
  feedbackRequired: z.boolean(),

  address: z
    .string()
    .min(1, { message: msg.addressRequired })
    .min(5, { message: msg.addressTooShort }),
});
