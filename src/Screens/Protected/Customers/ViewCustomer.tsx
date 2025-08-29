import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  clearCustomerError,
  initiateCustomerItemFetch,
  initiateFileFetch,
} from "../../../store/action";
import type { RootState } from "../../../store";
import { Image } from "primereact/image";
import { BreadCrumb } from "primereact/breadcrumb";
import { TbUserEdit } from "react-icons/tb";
import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import { Detail } from "../../../helper/HelperComponents/CustomerDetail";
import { ROUTER } from "../../../Routes/NavigationRoute";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import CustomLoader from "../../../shared/CustomLoaderModel";

const ViewCustomer: React.FC = () => {
  const fetchedCustomerViewDetails = useSelector(
    (state: RootState) => state.customerReducer.fetchedCustomerEditDetails
  );
  const errorMsg = useSelector(
    (state: RootState) => state.customerReducer.errorMsg
  );
  const isLoading=useSelector((state:RootState)=>state.customerReducer.isLoading);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileURL = useSelector(
    (state: RootState) => state.commonReducer.fileURL
  );

  const { customerId } = useParams();

  const items = [{ label: "Customer Details" }];
  const home = { label: "Customers", url: "/customers" };

  useEffect(() => {
    if (customerId) {
      dispatch(initiateCustomerItemFetch(customerId, "customer"));
      dispatch(initiateFileFetch(customerId, "customer"));
    }
  }, [customerId]);

  const customerDetailsConfig = [
    { label: "GST Number", value: fetchedCustomerViewDetails.gstNumber },
    { label: "Mobile", value: fetchedCustomerViewDetails.phoneNumber },
    { label: "Address", value: fetchedCustomerViewDetails.address },
    {
      label: "Is Active",
      value: fetchedCustomerViewDetails.isActive ? "Yes" : "No",
    },
    {
      label: "Send Email",
      value: fetchedCustomerViewDetails.sendEmail ? "Yes" : "No",
    },
    {
      label: "Mobile Number Verified",
      value: fetchedCustomerViewDetails.isVerfied ? "Yes" : "No",
    },
    {
      label: "Tax Type",
      value:
        fetchedCustomerViewDetails.taxTypeId === 1
          ? "SGST + CSGT"
          : fetchedCustomerViewDetails.taxTypeId === 2
          ? "IGST"
          : fetchedCustomerViewDetails.taxTypeId === 3
          ? "UTGST"
          : "-",
    },
    {
      label: "Alternative Number",
      value: fetchedCustomerViewDetails.alternateNumber,
    },
    { label: "Wedding Date", value: fetchedCustomerViewDetails.weddingDate },
    {
      label: "Send Sms",
      value: fetchedCustomerViewDetails.sendSms ? "Yes" : "No",
    },
    {
      label: "Send Whatsapp",
      value: fetchedCustomerViewDetails.sendWhatsapp ? "Yes" : "No",
    },
  ];

  return (
    <div className="w-full p-3 bg-gradient-to-br from-[#f9f7f7] to-[#dbe2ef]">
      {isLoading && <CustomLoader />}
      {errorMsg.length > 0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={() => dispatch(clearCustomerError())}
        />
      )}
      <div className="flex justify-between items-center flex-wrap gap-3 pb-2 mr-4 px-1 ">
        <div className="text-2xl font-bold text-[#3F72AF] ">
          <BreadCrumb model={items} home={home} />
        </div>
        <div className="">
          <RenderButtonChildren
            onClick={() => navigate(`${ROUTER.CUSTOMER_EDIT}${customerId}`)}
            className="bg-yellow-500 py-1 px-4 transition duration-300 ease-in-out hover:bg-yellow-400 hover:scale-105 shadow-md rounded-md flex-center gap-3"
          >
            <TbUserEdit className="text-xl" />
            Edit Customer
          </RenderButtonChildren>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 w-full">
        <div className="lg:col-span-1 lg:mx-0 bg-white/90 rounded-2xl shadow-xl border border-[#DBE2EF] flex flex-col flex-center p-8  mx-[10%]  ">
          <div className="mb-4">
            <Image
              src={
                fileURL ||
                "https://ui-avatars.com/api/?name=" +
                  encodeURIComponent(
                    fetchedCustomerViewDetails.name || "Customer"
                  )
              }
              alt={fetchedCustomerViewDetails.name || "Customer"}
              imageClassName="rounded-full border-4 border-[#3F72AF] w-[130px] h-[130px] lg:w-[160px] lg:h-[160px] shadow-lg object-cover bg-white"
              preview
            />
          </div>
          <div className="w-full text-center space-y-2 mb-4">
            <div className="text-xl font-bold text-[#112D4E]">
              {fetchedCustomerViewDetails.name || "-"}
            </div>
            <div className="text-[#3F72AF] text-sm">
              {fetchedCustomerViewDetails.email || "-"}
            </div>
            <div className="text-[#3F72AF] text-xs">
              Date of Birth: 
              <span className="text-[#112D4E] font-medium ps-1">
                 {fetchedCustomerViewDetails.dateOfBirth || "-"}
              </span>
            </div>
          </div>
          <button
            className="mt-4 px-6 py-2 rounded-lg bg-[#3F72AF] text-white font-semibold shadow hover:bg-[#112D4E] transition-all w-full"
            onClick={() => navigate(ROUTER.CUSTOMERS)}
          >
            Back to Customers
          </button>
        </div>

        <div className="lg:col-span-3 bg-white/90 rounded-2xl shadow-xl border border-[#DBE2EF] p-8 pt-2 lg:mr-4 flex flex-col">
          <h3 className="text-2xl font-semibold text-[#3F72AF] pb-2">
            More Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {customerDetailsConfig.map((detail, index) => (
              <Detail key={index} label={detail.label} value={detail.value} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCustomer;
