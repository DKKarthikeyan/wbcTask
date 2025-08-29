import type { Control, FieldErrors, FieldValues, UseFormRegister, UseFormTrigger, UseFormWatch } from "react-hook-form";
import type { filterParameter } from "../type";

export type DealerResponse = {
  totalCount: number;
  items: DealerItem[];
};

export type DealerItem = {
  dealerCode: string;
  creditAmount: number;
  creditDays: number;
  paymentType: string;
  taxTypeId: number;
  feedbackRequired: boolean;
  permitFormRequired: boolean;
  otherDetails: string | null;
  user: UserTypeResponse;
  contactDetails: string | null;
  dealerVehicleBrandsMaps: any[];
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
  surname: string | null;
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
  lastModificationTime: string | null;
  lastModifierId: string | null;
  creationTime: string;
  creatorId: string;
  id: string;
  extraProperties: ExtraProperties;
};

export type ExtraProperties = {
  AlternateNumber: string;
  Region: string;
  Pincode: string;
  SendWhatsapp: boolean;
  IsVerfied: boolean;
  SendEmail: boolean;
  IsPrimary: boolean;
  GstNumber: string;
  SendSms: boolean;
  DealerId: number;
  City: string;
  Address: string;
  UserType: string;
};

export type transformedDealerType = {
  id: number;
  isDeleted:boolean;
  name: string;
  email: string;
  phoneNumber: string;
  gstNumber: string;
  permitFormRequired: boolean;
  creditAmount: number;
  isActive: boolean;
  sendSms: boolean;
  sendEmail: boolean;
  sendWhatsapp: boolean;
  feedbackRequired: boolean;
};

export type DealerTableParams = {
  currentPage: number;
  rowsPerPage: number;
  filters: filterParameter;
  sortField: string;
  sortOrder: "asc" | "desc";
};

// Create Edit type

export type payloadDealerDetails = {
  creditAmount: number ;
  creditDays: number ;
  dealerCode: string;
  feedbackRequired: boolean;
  otherDetails: string ;
  paymentType: string;
  permitFormRequired: boolean ;
  taxTypeId: number;
  user: {
    userName: string;
    name: string;
    email: string;
    emailConfirmed: boolean;
    address: string;
    alternateNumber: string | undefined;
    city: string;
    dateOfBirth: string ;
    gstNumber: string;
    isActive: boolean;
    isVerfied: boolean;
    lockoutEnabled: boolean;
    phoneNumber: string;
    pincode: string;
    region: string;
    sendEmail: boolean;
    sendSms: boolean;
    sendWhatsapp: boolean;
    weddingDate: string ;
  };

  vehicleBrandMapList: {
    id: number;
    dealerId: number;
    vehicleBrandId: number;
  }[];
};


export type DealerContactDetailsProps<T extends FieldValues>= {
  control:Control<T>;
  watch: UseFormWatch<T>;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  trigger: UseFormTrigger<T>;

}


export type ContactDetail = {
  name: string;
  contactId?:string | number;
  designation: string;
  mobileNumber: string;
  alternateNumber?: string | undefined;
  email: string;
  sendSms?: boolean;
  sendEmail?: boolean;
}

export type ContactDetailsPayload ={
  userId: string;
  contactDetails: ContactDetail[] | undefined;
}


export type ViewContactTableProps = {
  contacts: Array<{
    mobileNumber: string;
    name: string;
    designation: string;
    alternateNumber: string;
    email: string;
    sendSms: boolean;
    sendEmail: boolean;
  }>;
}

export type ViewBooleanFieldProps = {
  label: string;
  value: boolean;
}


export type ViewSectionHeaderProps ={
  icon: React.ReactNode;
  title: string;
  bgColor: string;
  iconColor: string;
}

// Reusable Components
export type ViewInfoFieldProps = {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  fullWidth?: boolean;
}

