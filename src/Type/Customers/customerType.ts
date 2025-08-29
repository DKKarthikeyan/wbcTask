

export type CustomerResponse = {
  totalCount: number;
  items: CustomerItem[];
}

export type CustomerItem ={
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
}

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
}



export type transformedCustomerType={
  id:number,
  isDeleted:boolean,
  name:string,
  email:string,
  phoneNumber:string,
  gstNumber:string,
  taxTypeId:string,
  isActive:boolean,
  sendSms:boolean,
  sendEmail:boolean,
  sendWhatsapp:boolean,
}

export type fileUploadType={
  file:File,
  personId:string;
  fileType:string;
  person:string
}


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
}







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

export type  fetchedCustomerEditDetails = {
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