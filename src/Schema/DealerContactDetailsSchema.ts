import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";



export const contactDetailsdealerFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: msg.nameRequired })
    .min(4, { message: msg.nameTooShort })
    .regex(pattern.name, { message: msg.nameInvalid }),

  email: z
    .string()
    .min(1, { message: msg.emailRequired })
    .regex(pattern.email, { message: msg.emailInvalid }),

  sendEmail: z.boolean(),

  alternateNumber: z
    .string()
    .optional()
    .refine(
      (num) => !num || pattern.indianMobileNumber.test(num),
      { message: msg.mobileInvalid }
    ),

  designation: z
    .string()
    .min(1, { message: msg.designationRequired }),

  sendSms: z.boolean(),

  phoneNumber: z
    .string()
    .min(1, { message: msg.mobileRequired })
    .refine((num) => pattern.indianMobileNumber.test(num), {
      message: msg.mobileInvalid,
    }),
});



