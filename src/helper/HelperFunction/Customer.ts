import { activeBodyTemplate, booleanBodyTemplate } from "../TableTemplates/commonTemplate";
import { customerNameBodyTemplate, taxTypeBodyTemplate } from "../TableTemplates/customersTemplate";


export  const Customercolumns = [
    {
      field: "name",
      header: "Name",
      isFrozen: true,
      sortable: true,
      filter: true,
      body:customerNameBodyTemplate,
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
    field:"taxTypeId",
    header:"Tax Type",
    style: { minWidth: "150px" },
    body:(rowData:any)=>taxTypeBodyTemplate(rowData.taxTypeId),
    headerClassName: "GridHeader",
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

    
  ];