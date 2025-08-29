import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";

export const recruitmentSchema = z.object({
  fullName: z
    .string()
    .min(1, { message: msg.nameRequired })
    .min(4, { message: msg.nameTooShort })
    .regex(pattern.name, { message: msg.nameInvalid }),

  email: z
    .string()
    .min(1, { message: msg.emailRequired })
    .regex(pattern.email, { message: msg.emailInvalid }),

  phone: z
    .string()
    .min(1, { message: msg.mobileRequired })
    .refine((val) => pattern.indianMobileNumber.test(val), {
      message: msg.mobileInvalid,
    }),

  position: z
    .string()
    .min(1, { message: msg.positionRequired }),

  experience: z
    .string()
    .min(1, { message: msg.experienceRequired })
    .refine((val) => /^\d+$/.test(val) && parseInt(val) >= 0, {
      message: msg.experienceRequired,
    }),

  education: z
    .string()
    .min(1, { message: msg.educationRequired }),

  skills: z
    .array(z.string())
    .min(1, { message: msg.skillsRequired }),

  expectedSalary: z
    .string()
    .min(1, { message: msg.expectedSalaryRequired })
    .refine((val) => /^\d+(\.\d+)?$/.test(val), {
      message: msg.salaryInvalid,
    }),

  noticePeriod: z
    .string()
    .min(1, { message: msg.noticePeriodRequired }),

  resumeLink: z
    .string()
    .min(1, { message: msg.resumeLinkRequired })
    .url({ message: msg.urlInvalid }),

  coverLetter: z
    .string()
    .min(10, { message: msg.coverLetterRequired }),

  location: z
    .string()
    .min(1, { message: msg.workLocationRequired })
    .regex(pattern.city, { message: msg.workLocationInvalid }),
});