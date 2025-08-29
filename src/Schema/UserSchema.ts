import z from "zod";
import { validationMessages as msg } from "../config/validationMessages";
import { validationRegex as pattern } from "../config/validationRegex";

export const userFormSchema = z
  .object({
    personalInfo: z.object({
      name: z
        .string()
        .min(1, { message: msg.nameRequired })
        .min(4, { message: msg.nameTooShort })
        .regex(pattern.name, msg.nameInvalid),

      fatherName: z
        .string()
        .min(1, { message: msg.fatherNameRequired })
        .min(4, { message: msg.nameTooShort })
        .regex(pattern.name, msg.nameInvalid),

      motherName: z
        .string()
        .min(1, { message: msg.motherNameRequired })
        .min(4, { message: msg.nameTooShort })
        .regex(pattern.name, msg.nameInvalid),

      dateOfBirth: z.union([z.date(), z.undefined()]),

      maritalStatus: z.string().min(1, { message: msg.maritalStatusRequired }),

      languagesKnown: z
        .array(z.string())
        .min(1, { message: msg.languagesKnownRequired }),

      hobbies: z.array(z.string()).optional(),

      bloodGroup: z.string().min(1, { message: msg.bloodGroupRequired }),

      religion: z.string().min(1, { message: msg.religionRequired }),

      isHandicap: z.boolean(),

      employmentStatus: z
        .string()
        .min(1, { message: msg.employmentStatusRequired }),

      gender: z.string().min(1, { message: msg.genderRequired }),

      country: z.string().min(1, { message: msg.countryRequired }),

      gstNumber: z.string().optional(),
      panEinNumber: z.string(),
    }),

    contactInfo: z.object({
      email: z
        .string()
        .min(1, { message: msg.emailRequired })
        .regex(pattern.email, { message: msg.emailInvalid }),

      alternateEmail: z
        .string()
        .optional()
        .refine((email) => !email || pattern.email.test(email), {
          message: msg.emailInvalid,
        }),

      phoneNumber: z.string().optional(),

      alternateNumber: z.string().optional(),

      address: z
        .string()
        .min(1, { message: msg.addressRequired })
        .min(5, { message: msg.addressTooShort }),

      zipCode: z.string().optional(),

      alternateAddress: z.string().optional(),

      state: z.string().optional(),
      city: z.string().min(1, { message: msg.cityRequired }),
      prefferedContact: z
        .string()
        .min(1, { message: msg.prefferedContactRequired }),

      isPassport: z.boolean(),
      isLicense: z.boolean(),
    }),

    studentInfo: z.object({
      collegeName: z.string(),
      studentId: z.string(),
      studentEmail: z.string(),
      course: z.string(),
      yearOfStudy: z.string(),
      enrollmentNumber: z.string(),
      skills: z.array(z.string()),
      extracurricularActivities: z.array(z.string()).optional(),
      isFirstGraduate: z.boolean(),
    }),

    employmentInfo: z.object({
      companyName: z.string(),
      employeeId: z.string(),
      officeEmail: z.string(),
      jobTitle: z.string(),
      employmentType: z.string(),
      department: z.string(),
      yearsOfExperience: z.string(),
      workLocation: z.string(),

      technicalSkills: z.array(z.string()),
    }),

    documentUpload: z.object({
      documents: z
        .array(
          z.object({
            type: z.string().min(1),
            name: z.string().min(1),
            url: z.string().url(),
          })
        )
        .min(2, { message: msg.documentRequired }),
    }),

    termsAndConditions: z.object({
      isAgreed: z
        .boolean()
        .refine((val) => val === true, { message: msg.isAgreedRequired }),
    }),

    isDeleted: z.boolean(),
  })
  .superRefine((data, ctx) => {
    const { country, gstNumber, panEinNumber, employmentStatus, dateOfBirth } =
      data.personalInfo;
    const { state, phoneNumber, alternateNumber } = data.contactInfo;

    const { documents } = data.documentUpload;
    const seen = new Set<string>();

    // ✅ Validate only Student Info when employmentStatus = "Student"
    if (employmentStatus === "Student") {
      const studentSchema = userFormSchema.shape.studentInfo.extend({
        collegeName: z.string().min(1, { message: msg.collegeNameRequired }),
        studentId: z
          .string()
          .min(1, { message: msg.studentIdRequired })
          .refine((id) => pattern.studentId.test(id), {
            message: msg.studentIdInvalid,
          }),
        studentEmail: z
          .string()
          .min(1, { message: msg.emailRequired })
          .regex(pattern.email, { message: msg.emailInvalid }),
        course: z.string().min(1, { message: msg.courseRequired }),
        yearOfStudy: z.string().min(1, { message: msg.yearOfStudyRequired }),
        enrollmentNumber: z
          .string()
          .min(1, { message: msg.enrollmentNumberRequired })
          .refine((en) => pattern.enrollmentNumber.test(en), {
            message: msg.enrollmentNumberInvalid,
          }),
        skills: z.array(z.string()).min(1, { message: msg.skillsRequired }),
      });

      const result = studentSchema.safeParse(data.studentInfo);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          ctx.addIssue({
            path: ["studentInfo", ...issue.path],
            code: "custom",
            message: issue.message,
          });
        });
      }
    }

    // ✅ Validate only Employment Info when employmentStatus = "Employed"
    if (employmentStatus === "Employed") {
      const employmentSchema = userFormSchema.shape.employmentInfo.extend({
        companyName: z.string().min(1, { message: msg.companyNameRequired }),
        employeeId: z.string().min(1, { message: msg.employeeIdRequired }),
        officeEmail: z
          .string()
          .min(1, { message: msg.emailRequired })
          .regex(pattern.email, { message: msg.emailInvalid }),
        jobTitle: z.string().min(1, { message: msg.jobTitleRequired }),
        employmentType: z
          .string()
          .min(1, { message: msg.employmentTypeRequired }),
        department: z.string().min(1, { message: msg.departmentRequired }),
        workLocation: z
          .string()
          .min(1, { message: msg.workLocationRequired })
          .min(4, { message: msg.workLocationTooShort })
          .regex(pattern.name, msg.workLocationInvalid),
        yearsOfExperience: z
          .string()
          .min(1, { message: msg.experienceRequired }),
        technicalSkills: z
          .array(z.string())
          .min(1, { message: msg.skillsRequired }),
      });

      const result = employmentSchema.safeParse(data.employmentInfo);
      if (!result.success) {
        result.error.issues.forEach((issue) => {
          ctx.addIssue({
            path: ["employmentInfo", ...issue.path],
            code: "custom",
            message: issue.message,
          });
        });
      }
    }

    documents.forEach((doc) => {
      if (seen.has(doc.name)) {
        ctx.addIssue({
          path: ["documentUpload", "documents"],
          code: "custom",
          message: msg.documentDuplication,
        });
      } else {
        seen.add(doc.name);
      }
    });
    if (!!employmentStatus && !dateOfBirth) {
      ctx.addIssue({
        path: ["personalInfo", "dateOfBirth"],
        code: "custom",
        message: msg.dobRequired,
      });
    }

    if (dateOfBirth) {
      const today = new Date();
      const dob = new Date(dateOfBirth);
      const age =
        today.getFullYear() -
        dob.getFullYear() -
        (today < new Date(today.getFullYear(), dob.getMonth(), dob.getDate())
          ? 1
          : 0);

      if (dob > today) {
        ctx.addIssue({
          path: ["personalInfo", "dateOfBirth"],
          code: "custom",
          message: msg.dobInvalid,
        });
      }

      if (employmentStatus === "Student" && age < 18) {
        ctx.addIssue({
          path: ["personalInfo", "dateOfBirth"],
          code: "custom",
          message: msg.studentAgeMismatch,
        });
      }

      if (employmentStatus === "Employed" && age < 21) {
        ctx.addIssue({
          path: ["personalInfo", "dateOfBirth"],
          code: "custom",
          message: msg.employeeAgeMismatch,
        });
      }
    }

    if (!!country && !phoneNumber) {
      ctx.addIssue({
        path: ["contactInfo", "phoneNumber"],
        code: "custom",
        message: msg.mobileRequired,
      });
    }

    if (country === "India") {
      if (!data.contactInfo.zipCode) {
        ctx.addIssue({
          path: ["contactInfo", "zipCode"],
          code: "custom",
          message: msg.zipRequired,
        });
      } else if (!pattern.indianZipCode.test(data.contactInfo.zipCode)) {
        ctx.addIssue({
          path: ["contactInfo", "zipCode"],
          code: "custom",
          message: msg.zipInvalidIndia,
        });
      }
      if (phoneNumber && !pattern.indianMobileNumber.test(phoneNumber)) {
        ctx.addIssue({
          path: ["contactInfo", "phoneNumber"],
          code: "custom",
          message: msg.mobileInvalidIndia,
        });
      }
      if (
        alternateNumber &&
        !pattern.indianMobileNumber.test(alternateNumber)
      ) {
        ctx.addIssue({
          path: ["contactInfo", "alternateNumber"],
          code: "custom",
          message: msg.mobileInvalidIndia,
        });
      }
    }

    if (country === "United States") {
      if (!data.contactInfo.zipCode) {
        ctx.addIssue({
          path: ["contactInfo", "zipCode"],
          code: "custom",
          message: msg.zipRequired,
        });
      } else if (!pattern.usZipCode.test(data.contactInfo.zipCode)) {
        ctx.addIssue({
          path: ["contactInfo", "zipCode"],
          code: "custom",
          message: msg.zipInvalidUS,
        });
      }
      if (phoneNumber && !pattern.usMobileNumber.test(phoneNumber)) {
        ctx.addIssue({
          path: ["contactInfo", "phoneNumber"],
          code: "custom",
          message: msg.mobileInvalidUS,
        });
      }
      if (alternateNumber && !pattern.usMobileNumber.test(alternateNumber)) {
        ctx.addIssue({
          path: ["contactInfo", "alternateNumber"],
          code: "custom",
          message: msg.mobileInvalidUS,
        });
      }
    }

    if (!!country && !state) {
      ctx.addIssue({
        path: ["contactInfo", "state"],
        code: "custom",
        message: msg.stateRequired,
      });
    }

    if (!!country && !state) {
      ctx.addIssue({
        path: ["contactInfo", "state"],
        code: "custom",
        message: msg.stateRequired,
      });
    }

    if (country === "India") {
      if (!gstNumber) {
        ctx.addIssue({
          path: ["personalInfo", "gstNumber"],
          code: "custom",
          message: msg.gstRequired,
        });
      } else if (!pattern.GST.test(gstNumber)) {
        ctx.addIssue({
          path: ["personalInfo", "gstNumber"],
          code: "custom",
          message: msg.gstInvalid,
        });
      }
      if (!panEinNumber) {
        ctx.addIssue({
          path: ["personalInfo", "panEinNumber"],
          code: "custom",
          message: msg.panRequired,
        });
      } else if (!pattern.PAN.test(panEinNumber)) {
        ctx.addIssue({
          path: ["personalInfo", "panEinNumber"],
          code: "custom",
          message: msg.panInvalid,
        });
      }
    }

    if (country == "United States") {
      if (!panEinNumber) {
        ctx.addIssue({
          path: ["personalInfo", "panEinNumber"],
          code: "custom",
          message: msg.EinRequired,
        });
      } else if (!pattern.EIN.test(panEinNumber)) {
        ctx.addIssue({
          path: ["personalInfo", "panEinNumber"],
          code: "custom",
          message: msg.EinInvalid,
        });
      }
    }
  });
