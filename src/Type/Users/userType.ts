import type {
  Control,
  FieldErrors,
  FieldValues,
  UseFormRegister,
  UseFormReset,
  UseFormResetField,
  UseFormGetValues,
  UseFormSetValue,
  UseFormTrigger,
  UseFormWatch,
  UseFormSetError,
  UseFormClearErrors,
} from "react-hook-form";

export type CustomerResponse = {
  totalCount: number;
  items: CustomerItem[];
};

export type CustomerItem = {
  taxTypeId: number;
  alternateNumber: string;
  feedbackRequired: boolean;
  user: UserTypeResponse;
  isDeleted: boolean;
  deleterId: string | null;
  deletionTime: string | null;
  lastModificationTime: string | null;
  lastModifierId: string | null;
  creationTime: string;
  creatorId: string;
  id: number;
};

export type UserTypeResponse = {
  tenantId: string | null;
  userName: string;
  name: string;
  surname: string;
  email: string;
  emailConfirmed: boolean;
  phoneNumber: string;
  phoneNumberConfirmed: boolean;
  isActive: boolean;
  lockoutEnabled: boolean;
  accessFailedCount: number;
  lockoutEnd: string | null;
  concurrencyStamp: string;
  entityVersion: number;
  lastPasswordChangeTime: string;
  isDeleted: boolean;
  deleterId: string | null;
  deletionTime: string | null;
  lastModificationTime: string;
  lastModifierId: string;
  creationTime: string;
  creatorId: string;
  id: string;
  extraProperties: ExtraProperties;
};

export type fileUploadType = {
  file: File;
  personId: string;
  fileType: string;
  person: string;
};

export type ExtraProperties = {
  AlternateNumber: string;
  IsSuperAdmin: boolean;
  Region: string;
  Pincode: string;
  SendWhatsapp: boolean;
  CustomerId: number;
  IsVerfied: boolean;
  SendEmail: boolean;
  IsPrimary: boolean;
  GstNumber: string;
  PANCardNo: string;
  SendSms: boolean;
  City: string;
  IsAdmin: boolean;
  Address: string;
  HomeAddress: string;
  UserType: string;
};

export type payLoadCustomerDetails = {
  taxTypeId: number;
  alternateNumber: string | undefined;
  feedbackRequired: boolean;
  user: {
    username: string;
    name: string;
    email: string;
    address: string;
    dateOfBirth: string | undefined;
    gstNumber: string | undefined;
    isActive: boolean;
    isVerfied: boolean;
    lockoutEnabled: boolean;
    phoneNumber: string;
    sendEmail: boolean;
    sendSms: boolean;
    sendWhatsapp: boolean;
    weddingDate: string | undefined;
  };
};

export type fetchedCustomerEditDetails = {
  name: string;
  userName: string;
  email: string;
  phoneNumber: string;
  gstNumber: string;
  taxTypeId: number;
  alternateNumber: string;
  sendSms: boolean;
  sendEmail: boolean;
  sendWhatsapp: boolean;
  isActive: boolean;
  isVerfied: boolean;
  lockoutEnabled: boolean;
  feedbackRequired: boolean;
  address: string;
  dateOfBirth: string;
  weddingDate: string;
};

export type transformedUserTableType = {
  id: string;
  isDeleted: boolean;
  name: string;
  email: string;
  phoneNumber: string;
  country: string;
  isPassport:boolean;
  isLicense:boolean;
};

export type userSubMenuProps<T extends FieldValues> = {
  control: Control<T>;
  watch: UseFormWatch<T>;
  register: UseFormRegister<T>;
  setError?:UseFormSetError<T>;
  clearErrors?:UseFormClearErrors<T>;
  errors: FieldErrors<T>;
  trigger: UseFormTrigger<T>;
  setValue: UseFormSetValue<T>;
  getValues?: UseFormGetValues<T>;
};

export type UserFormType = {
  id:string,
  personalInfo: {
    name: string;
    fatherName: string;
    motherName: string;
    dateOfBirth?: Date | undefined;
    maritalStatus: string;
    languagesKnown: string[];
    hobbies?: string[];
    bloodGroup: string;
    religion: string;
    isHandicap: boolean;
    employmentStatus: string;
    gender: string;
    country: string;
    gstNumber?: string;
    panEinNumber: string;
  };
  contactInfo: {
    email: string;
    alternateEmail?: string;
    phoneNumber?: string;
    alternateNumber?: string;
    address: string;
    alternateAddress?: string;
    zipCode?:string;
    state?: string;
    city: string;
    prefferedContact: string;
    isPassport: boolean;
    isLicense: boolean;
  };
  studentInfo: {
    collegeName: string;
    studentId: string;
    studentEmail: string;
    course: string;
    yearOfStudy: string;
    enrollmentNumber: string;
    skills: string[];
    extracurricularActivities?: string[];
    isFirstGraduate: boolean;
  };
  employmentInfo: {
    companyName: string;
    employeeId: string;
    officeEmail: string;
    jobTitle: string;
    employmentType: string;
    department: string;
    yearsOfExperience: string;
    workLocation?: string;
    technicalSkills: string[];
  };
  documentUpload: {
    documents: {
      type: string;
      name: string;
      url: string;
    }[];
  };
  termsAndConditions: {
    isAgreed: boolean;
  };
  isDeleted:boolean
};


