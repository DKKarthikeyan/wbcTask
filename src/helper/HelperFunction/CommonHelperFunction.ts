import { FilterMatchMode } from "primereact/api";

  export const personStatus = [
    { name: "All", code: "" },
    { name: "Active", code: "&IsDeleted=false" },
    { name: "Deleted", code: "&IsDeleted=true" },
    { name: "Email Verified", code: "&IsVerfied=true" },
  ];

  export const defaultFilter = {
    name: { value: null, matchMode: FilterMatchMode.CONTAINS },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    phoneNumber: { value: null, matchMode: FilterMatchMode.CONTAINS },
  };  