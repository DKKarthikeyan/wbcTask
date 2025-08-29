import React from "react";
import { useGetUserDetails } from "../../../Hooks/Users/createEditUserHook";
import { useNavigate, useParams } from "react-router-dom";
import CustomLoader from "../../../shared/CustomLoaderModel";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import {
  userConstants,
  userDetailsConfig,
} from "../../../helper/HelperFunction/Users/userFunction";
import {
  DocumentCard,
  InfoCard,
  InfoItem,
} from "../../../helper/HelperComponents/ViewUserDetails";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { BreadCrumb } from "primereact/breadcrumb";
import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import { TbUserEdit } from "react-icons/tb";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store";

const ViewUser: React.FC = () => {
  const navigate = useNavigate();
  const { userId } = useParams();
      const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );

  const {
    data: User,
    isLoading: UserDetailsLoading,
    isError,
    error,
  } = useGetUserDetails(userId ?? "");

  if (UserDetailsLoading) return <CustomLoader />;
  if (isError)
    return <CustomErrorModel messages={[error.message]} onClose={false} />;
  if (!User) return null;

  const items = [{ label: "User Details" }];
  const home = { label: "User", url: ROUTER.USERS };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className={`createEditUserHeader w-full ${isVerticalMenuCollapsed ? "w-6/12":""}`}>
        <div>
          <BreadCrumb
            className="createEditUserBreadCrumb"
            model={items}
            home={home}
          />
        </div>
        <div>
          <RenderButtonChildren
            onClick={() => navigate(`${ROUTER.USERS_EDIT}${userId}`)}
            className="bg-gray-800 py-1 px-4 transition duration-300 ease-in-out hover:bg-gray-900 hover:scale-105 shadow-md rounded-md flex-center gap-3"
          >
            <TbUserEdit className="text-xl" />
            Edit User
          </RenderButtonChildren>
        </div>
      </div>
  

      <div className="px-4 sm:px-6 lg:px-8 py-10">


        <div className="grid grid-cols-1 mt-6 lg:grid-cols-2 gap-8">
       
          <InfoCard title="Personal Information" icon="🔐">
            {userDetailsConfig.personalInfo.map((field, idx) => (
              <InfoItem
                key={idx}
                label={field.label}
                value={User.personalInfo[field.key]}
                type={field.type}
              />
            ))}
          </InfoCard>

      
          <InfoCard title="Contact Information" icon="📞">
            {userDetailsConfig.contactInfo.map((field, idx) => (
              <InfoItem
                key={idx}
                label={field.label}
                value={User.contactInfo[field.key]}
                type={field.type}
              />
            ))}
          </InfoCard>

 
          {User.personalInfo.employmentStatus ===
            userConstants.STUDENT_INFO_RADIO && (
            <InfoCard title="Academic Information" icon="🎓">
              {userDetailsConfig.studentInfo.map((field, idx) => (
                <InfoItem
                  key={idx}
                  label={field.label}
                  value={User.studentInfo[field.key]}
                  type={field.type}
                />
              ))}
            </InfoCard>
          )}

          {User.personalInfo.employmentStatus ===
            userConstants.EMPLOYMENT_INFO_RADIO && (
            <InfoCard title="Employment Information" icon="💼">
              {userDetailsConfig.employmentInfo.map((field, idx) => (
                <InfoItem
                  key={idx}
                  label={field.label}
                  value={User.employmentInfo[field.key]}
                  type={field.type}
                />
              ))}
            </InfoCard>
          )}


   
          <InfoCard title="Documents" icon="📄">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {User.documentUpload.documents.map((doc: any, index: number) => (
                <DocumentCard key={index} doc={doc} />
              ))}
            </div>
          </InfoCard>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;
