import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  initiateDealerItemFetch,
  initiateFileFetch,
} from "../../../store/action";
import type { RootState } from "../../../store";
import { Image } from "primereact/image";
import { ROUTER } from "../../../Routes/NavigationRoute";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Hash,
  Smartphone,
  Users,
} from "lucide-react";
import { ViewBooleanField } from "../../../helper/HelperComponents/ViewBooleanField";
import { ViewContactTable } from "../../../helper/HelperComponents/ViewContactTable";
import { ViewSectionHeader } from "../../../helper/HelperComponents/ViewSectionHeader";
import { ViewInfoField } from "../../../helper/HelperComponents/ViewInfoField";
import { BreadCrumb } from "primereact/breadcrumb";
import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import { TbUserEdit } from "react-icons/tb";
import CustomLoader from "../../../shared/CustomLoaderModel";

// Configuration Objects
const generalDetailsConfig = [
  {
    key: "name",
    label: "Full Name",
    icon: <User className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "userName",
    label: "Username",
    icon: <Hash className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "email",
    label: "Email",
    icon: <Mail className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "phoneNumber",
    label: "Mobile Number",
    icon: <Phone className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "alternateNumber",
    label: "Alternate Number",
    icon: <Smartphone className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "address",
    label: "Address",
    icon: <MapPin className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: true,
  },
  {
    key: "city",
    label: "City",
    icon: <Building className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "pincode",
    label: "Pincode",
    icon: <MapPin className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: false,
  },
  {
    key: "region",
    label: "Region",
    icon: <MapPin className="w-4 h-4 mr-2 text-blue-500" />,
    fullWidth: true,
  },
];

const moreDetailsConfig = [
  {
    key: "dealerCode",
    label: "Dealer Code",
  },
  {
    key: "paymentType",
    label: "Payment Type",
  },
  {
    key: "creditDays",
    label: "Credit Days",
  },
  {
    key: "creditAmount",
    label: "Credit Amount",
  },
  {
    key: "gstNumber",
    label: "GST Number",
  },
  {
    key: "taxTypeId",
    label: "Tax Type ID",
  },
];

const booleanFieldsConfig = [
  {
    key: "feedbackRequired",
    label: "Feedback Required",
  },
  {
    key: "sendEmail",
    label: "Send Email",
  },
  {
    key: "sendSms",
    label: "Send SMS",
  },
  {
    key: "sendWhatsapp",
    label: "Send WhatsApp",
  },
  {
    key: "isActive",
    label: "Is Active",
  },
  {
    key: "isVerfied",
    label: "Is Verified",
  },
];

const ViewDealer: React.FC = () => {
  const mappedDealerEditDetails = useSelector(
    (state: RootState) => state.dealerReducer.mappedDealerEditDetails
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading=useSelector((state:RootState)=>state.dealerReducer.isLoading)
  const fileURL = useSelector(
    (state: RootState) => state.commonReducer.fileURL
  );

  const { dealerId } = useParams();

  const items = [{ label: "Dealer Details" }];
  const home = { label: "Dealer", url: ROUTER.DEALERS };

  useEffect(() => {
    if (dealerId) {
      dispatch(initiateFileFetch(dealerId, "dealer"));
      dispatch(initiateDealerItemFetch(dealerId, "dealer"));
    }

  }, [dealerId]);

  if (!mappedDealerEditDetails) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 lg:p-6">
           {isLoading && <CustomLoader />}
      <div className="">
        {/* Header */}
        <div className="flex justify-between items-center flex-wrap gap-3 pb-2 mr-4 px-1 ">
          <div className="text-2xl font-bold text-[#3F72AF] ">
            <BreadCrumb model={items} home={home} />
          </div>
          <div className="">
            <RenderButtonChildren
              onClick={() => navigate(`${ROUTER.DEALER_EDIT}${dealerId}`)}
              className="bg-yellow-500 py-1 px-4 transition duration-300 ease-in-out hover:bg-yellow-400 hover:scale-105 shadow-md rounded-md flex-center gap-3"
            >
              <TbUserEdit className="text-xl" />
              Edit Dealer
            </RenderButtonChildren>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Section 1: General Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
              <ViewSectionHeader
                icon={<User className="w-7 h-7" />}
                title="General Details"
                bgColor="bg-blue-100"
                iconColor="text-blue-600"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <div className="flex justify-center">
                    <div className="relative group">
                      <Image
                        src={
                          fileURL ||
                          "https://ui-avatars.com/api/?name=" +
                            encodeURIComponent(
                              mappedDealerEditDetails.name || "Dealer"
                            )
                        }
                        alt={mappedDealerEditDetails.name || "Dealer"}
                        width="250"
                        height="250"
                        className="rounded-2xl shadow-lg object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                        preview
                      />
                    </div>
                  </div>
                </div>

                {generalDetailsConfig.map((field) => (
                  <ViewInfoField
                    key={field.key}
                    label={field.label}
                    value={
                      mappedDealerEditDetails[
                        field.key as keyof typeof mappedDealerEditDetails
                      ] as string
                    }
                    icon={field.icon}
                    fullWidth={field.fullWidth}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: More Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100 h-fit">
              <ViewSectionHeader
                icon={<Building className="w-7 h-7" />}
                title="More Details"
                bgColor="bg-indigo-100"
                iconColor="text-indigo-600"
              />

              <div className="space-y-3">
                {moreDetailsConfig.map((field) => (
                  <ViewInfoField
                    key={field.key}
                    label={field.label}
                    value={
                      mappedDealerEditDetails[
                        field.key as keyof typeof mappedDealerEditDetails
                      ] as string
                    }
                    icon={<></>}
                  />
                ))}

                {/* Boolean Fields */}
                <div className="space-y-2.5 pt-2">
                  {booleanFieldsConfig.map((field) => (
                    <ViewBooleanField
                      key={field.key}
                      label={field.label}
                      value={
                        mappedDealerEditDetails[
                          field.key as keyof typeof mappedDealerEditDetails
                        ] as boolean
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Contact Details */}
        <div className="mt-6">
          <div className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
            <ViewSectionHeader
              icon={<Users className="w-7 h-7" />}
              title="Contact Details"
              bgColor="bg-green-100"
              iconColor="text-green-600"
            />
            <ViewContactTable
              contacts={mappedDealerEditDetails.contacts || []}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDealer;
