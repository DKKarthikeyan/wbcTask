import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";

export const dealerFormSchema = z.object({
  creditAmount: z
    .string()
    .min(1, msg.creditAmountRequired)
    .refine((val) => /^\d+(\.\d+)?$/.test(val) && parseFloat(val) > 0 && val.length<=20, {
      message: msg.creditAmountInvalid,
    }),
  creditDays: z
    .string()
    .min(1, msg.creditDaysRequired)
    .refine((val) => /^\d+(\.\d+)?$/.test(val) && parseFloat(val) > 0 && parseFloat(val) < 1000, {
      message: msg.creditDaysInvalid,
    }),
  dealerCode: z
    .string()
    .min(1, { message: msg.dealerCodeRequired })
    .regex(pattern.dealerCode, { message: msg.dealerCodeInvalid }),

  feedbackRequired: z.boolean(),

  otherDetails: z.string(),

  paymentType: z.string().min(1, { message: msg.paymentTypeRequired }),

  permitFormRequired: z.boolean(),

  taxTypeId: z
    .number({ message: msg.taxTypeRequired })
    .positive({ message: msg.taxTypeRequired }),

  userName: z
    .string()
    .min(1, { message: msg.usernameRequired })
    .min(4, { message: msg.usernameTooShort }),

  name: z
    .string()
    .min(1, { message: msg.nameRequired })
    .min(4, { message: msg.nameTooShort })
    .regex(pattern.name, { message: msg.nameInvalid }),

  email: z
    .string()
    .min(1, { message: msg.emailRequired })
    .regex(pattern.email, { message: msg.emailInvalid }),

  emailConfirmed: z.boolean(),

  address: z
    .string()
    .min(1, { message: msg.addressRequired })
    .min(5, { message: msg.addressTooShort }),

  alternateNumber: z
    .string()
    .optional()
    .refine((num) => !num || pattern.indianMobileNumber.test(num), {
      message: msg.mobileInvalid,
    }),

  city: z
    .string()
    .min(1, { message: msg.cityRequired })
    .regex(pattern.city, { message: msg.cityInvalid }),

  dateOfBirth: z.string(),

  gstNumber: z
    .string()
    .min(1, { message: msg.gstRequired })
    .regex(pattern.GST, { message: msg.gstInvalid }),

  isActive: z.boolean(),
  isVerfied: z.boolean(),
  lockoutEnabled: z.boolean(),

  phoneNumber: z
    .string()
    .min(1, { message: msg.mobileRequired })
    .refine((num) => pattern.indianMobileNumber.test(num), {
      message: msg.mobileInvalid,
    }),
  pincode: z
    .string()
    .min(1, { message: msg.pincodeRequired })
    .regex(pattern.pincode, { message: msg.pincodeInvalid }),

  region: z
    .string()
    .min(1, { message: msg.regionRequired })
    .regex(pattern.region, { message: msg.regionInvalid }),

  sendEmail: z.boolean(),
  sendSms: z.boolean(),
  sendWhatsapp: z.boolean(),

  weddingDate: z.string(),

  vehicleBrandMapList: z
    .array(z.number())
    .min(1, { message: msg.vehicleBrandsRequired }),

  contacts: z.array(
    z.object({
      name: z
        .string()
        .min(1, { message: msg.nameRequired })
        .min(4, { message: msg.nameTooShort })
        .regex(pattern.name, { message: msg.nameInvalid }),

         contactId:z.number().optional(),

      email: z
        .string()
        .min(1, { message: msg.emailRequired })
        .regex(pattern.email, { message: msg.emailInvalid }),

      sendEmail: z.boolean().optional(),

     

      alternateNumber: z
        .string()
        .optional()
        .refine((num) => !num || pattern.indianMobileNumber.test(num), {
          message: msg.mobileInvalid,
        }),

      designation: z.string().min(1, { message: msg.designationRequired }),

      sendSms: z.boolean().optional(),

      mobileNumber: z
        .string()
        .min(1, { message: msg.mobileRequired })
        .refine((num) => pattern.indianMobileNumber.test(num), {
          message: msg.mobileInvalid,
        }),
    })
  ).optional(),
});
