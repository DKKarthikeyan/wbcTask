import type { FileRejection } from "react-dropzone";
import type { dealerFormData } from "../../../Screens/Protected/Dealers/CreateEditDealer";
import {
  activeBodyTemplate,
  booleanBodyTemplate,
} from "../../TableTemplates/commonTemplate";
import {
  creaditAmountBodyTemplate,
  dealerNameBodyTemplate,
} from "../../TableTemplates/dealersTemplate";
import { showToast } from "../helperFunction";
import { useDispatch } from "react-redux";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { initiateContactFetch, setToastMessage } from "../../../store/action";
import { ROUTER } from "../../../Routes/NavigationRoute";
import type { Dispatch } from "redux";

export const dealerColumns = [
  {
    field: "name",
    header: "Name",
    isFrozen: true,
    sortable: true,
    filter: true,
    body: dealerNameBodyTemplate,
    filterField: "name",
    filterPlaceholder: "Search by name",
    headerClassName:
      "bg-[#F9F7F7] text-[#112D4E] min-w-[250px] font-semibold border-b border-gray-200",
  },
  {
    field: "email",
    header: "Email",
    sortable: true,
    filter: true,
    filterField: "email",
    filterPlaceholder: "Search by email",
  },
  {
    field: "phoneNumber",
    header: "Mobile",
    sortable: true,
    filter: true,
    filterField: "phoneNumber",
    filterPlaceholder: "Search by mobile",
    headerClassName: "GridHeader min-w-[150px] ",
  },
  {
    field: "gstNumber",
    header: "GST Number",
    style: { minWidth: "180px" },
    columnClassName: "!text-center",
    headerClassName: "GridHeader",
  },
  {
    field: "permitFormRequired",
    header: "PFR",
    body: (rowData: any) => booleanBodyTemplate(rowData.permitFormRequired),
    headerClassName: "GridHeader",
  },
  {
    field: "creditAmount",
    body: (rowData: any) => creaditAmountBodyTemplate(rowData.creditAmount),
    style: { minWidth: "120px" },
    header: "Credit Amount",
    headerClassName: "GridHeader ",
  },
  {
    field: "isActive",
    header: "Status",
    body: (rowData: any) => activeBodyTemplate(rowData.isActive),
    style: { minWidth: "100px" },
    headerClassName: "GridHeader",
  },
  {
    field: "sendSms",
    header: "Send SMS",
    body: (rowData: any) => booleanBodyTemplate(rowData.sendSms),
    style: { minWidth: "100px" },
    headerClassName: "GridHeader",
  },
  {
    field: "sendEmail",
    header: "Send Email",
    body: (rowData: any) => booleanBodyTemplate(rowData.sendEmail),
    style: { minWidth: "100px" },
    headerClassName: "GridHeader",
  },
  {
    field: "sendWhatsapp",
    header: "Send WhatsApp",
    body: (rowData: any) => booleanBodyTemplate(rowData.sendWhatsapp),
    style: { minWidth: "120px" },
    headerClassName: "GridHeader",
  },
  {
    field: "feedbackRequired",
    header: "Feedback",
    body: (rowData: any) => booleanBodyTemplate(rowData.feedbackRequired),
    headerClassName: "GridHeader",
  },
];

export const paymentOptions = [
  { label: "Cash", value: "Cash" },
  { label: "Card", value: "Card" },
  { label: "Credit", value: "Credit" },
];

export const mapDealerPayloadToFormValues = (payload: any) => {
  return {
    creditAmount: payload.creditAmount?.toString() || "",
    creditDays: payload.creditDays?.toString() || "",
    dealerCode: payload.dealerCode || "",
    feedbackRequired: payload.feedbackRequired ?? false,
    otherDetails: payload.otherDetails ?? "",
    paymentType: payload.paymentType || "",
    permitFormRequired: payload.permitFormRequired ?? false,
    taxTypeId: payload.taxTypeId ?? 0,
    userId: payload.user?.id ?? "",

    // user fields
    userName: payload.user?.userName || "",
    name: payload.user?.name || "",
    email: payload.user?.email || "",
    emailConfirmed: payload.user?.emailConfirmed ?? false,
    address: payload.user?.extraProperties?.Address || "",
    alternateNumber: payload.user?.extraProperties?.AlternateNumber || "",
    city: payload.user?.extraProperties?.City || "",
    dateOfBirth: payload.user?.extraProperties?.DateOfBirth || "",
    gstNumber: payload.user?.extraProperties?.GstNumber || "",
    isActive: payload.user?.isActive ?? false,
    isVerfied: payload.user?.extraProperties?.IsVerfied ?? false,
    lockoutEnabled: payload.user?.lockoutEnabled ?? false,
    phoneNumber: payload.user?.phoneNumber || "",
    pincode: payload.user?.extraProperties?.Pincode || "",
    region: payload.user?.extraProperties?.Region || "",
    sendEmail: payload.user?.extraProperties?.SendEmail ?? false,
    sendSms: payload.user?.extraProperties?.SendSms ?? false,
    sendWhatsapp: payload.user?.extraProperties?.SendWhatsapp ?? false,
    weddingDate: payload.user?.extraProperties?.WeddingDate || "",

    // vehicle brands
    vehicleBrandMapList:
      payload.dealerVehicleBrandsMaps?.map(
        (brand: any) => brand.vehicleBrandId
      ) || [],
  };
};

export const mapEditDealerPayloadToFormValues = ({
  fetchedEditDetails,
  contactDetailsPayload,
}: {
  fetchedEditDetails: any;
  contactDetailsPayload: any;
}) => {
  let formattedContactDetails = contactDetailsPayload.contactDetails.map(
    (contact: any) => {
      const { id, ...rest } = contact;
      return { ...rest, contactId: id };
    }
  );
  return {
    ...fetchedEditDetails,
    contacts: formattedContactDetails,
  };
};

export const mapFormValuesToCreateDealerPayload = (
  dealerDetails: dealerFormData
) => {
  let formatVehicleBrandMapList = dealerDetails.vehicleBrandMapList.map(
    (vechicleId) => {
      return { id: 0, dealerId: 0, vehicleBrandId: vechicleId };
    }
  );
  return {
    creditAmount: Number(dealerDetails.creditAmount),
    creditDays: Number(dealerDetails.creditDays),
    dealerCode: dealerDetails.dealerCode,
    feedbackRequired: dealerDetails.feedbackRequired,
    otherDetails: dealerDetails.otherDetails,
    paymentType: dealerDetails.paymentType,
    permitFormRequired: dealerDetails.permitFormRequired,
    taxTypeId: dealerDetails.taxTypeId,
    user: {
      userName: dealerDetails.userName,
      name: dealerDetails.name,
      email: dealerDetails.email,
      emailConfirmed: dealerDetails.emailConfirmed,
      address: dealerDetails.address,
      alternateNumber: dealerDetails.alternateNumber,
      city: dealerDetails.city,
      dateOfBirth: dealerDetails.dateOfBirth,
      gstNumber: dealerDetails.gstNumber,
      isActive: dealerDetails.isActive,
      isVerfied: dealerDetails.isVerfied,
      lockoutEnabled: dealerDetails.lockoutEnabled,
      phoneNumber: dealerDetails.phoneNumber,
      pincode: dealerDetails.pincode,
      region: dealerDetails.region,
      sendEmail: dealerDetails.sendEmail,
      sendSms: dealerDetails.sendSms,
      sendWhatsapp: dealerDetails.sendWhatsapp,
      weddingDate: dealerDetails.weddingDate,
    },
    vehicleBrandMapList: formatVehicleBrandMapList,
  };
};

export const mapFormValuesToContactDealerPayload = (
  dealerDetails: dealerFormData,
  fetchedDealerEditDetails: any
) => {
  const transformedContacts = dealerDetails.contacts?.map(
    ({ contactId, ...rest }) => ({
      id: contactId,
      ...rest,
    })
  );

  return {
    userId: fetchedDealerEditDetails.userId,
    contactDetails: transformedContacts,
  };
};

export const handleFileRejection = (
  fileRejections: readonly FileRejection[]
) => {
  if (fileRejections.length > 0) {
    fileRejections.forEach(({ errors }) => {
      errors.forEach((err) => {
        if (err.code === "file-too-large") {
          showToast("File is too Large (Max-size : 2MB)", "error");
        } else if (err.code == "file-invalid-type") {
          showToast("File must be of Image type", "error");
        }
      });
    });
  }
};

export const switchToastMessage = (
  toastMessage: { msg: string; type?: string },
  fetchedDealerEditDetailsUserId: string,
  navigate: NavigateFunction,
  dispatch: Dispatch
) => {
  switch (toastMessage.type) {
    case "successRedirect": {
      showToast(toastMessage.msg, "success");
      dispatch(setToastMessage({ msg: "" }));
      navigate(ROUTER.DEALERS);
      break;
    }

    case "successDeleteContact": {
      showToast(toastMessage.msg, "success");
      dispatch(setToastMessage({ msg: "" }));
      dispatch(initiateContactFetch(fetchedDealerEditDetailsUserId));
      break;
    }

    default:
      console.error("Invalid Error Message");
  }
};
