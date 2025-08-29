import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import { SiAwssecretsmanager } from "react-icons/si";
import { GrContactInfo } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import { setUserSubMenu } from "../../../store/action";
import { FcDocument } from "react-icons/fc";
import { PiHandshake, PiStudentBold } from "react-icons/pi";
import type { RootState } from "../../../store";
import { Tooltip } from "primereact/tooltip";
import type { FieldErrors, UseFormWatch } from "react-hook-form";
import type { userFormData } from "./CreateEditUser";
import { MdWorkOutline } from "react-icons/md";
import { Badge } from "primereact/badge";
import { userConstants } from "../../../helper/HelperFunction/Users/userFunction";

type VerticalUserSubMenuProps = {
  errors: FieldErrors<userFormData>;
  watch: UseFormWatch<userFormData>;
};

const VerticalUserSubMenu = ({ errors, watch }: VerticalUserSubMenuProps) => {
  const selectedEmploymentStatus = watch("personalInfo.employmentStatus");
  const userSubMenu = useSelector(
    (state: RootState) => state.userReducer.userSubMenu
  );
  const dispatch = useDispatch();
  const personalInfoErrors = Object.keys(errors.personalInfo || {}).length;
  const contactInfoErrors = Object.keys(errors.contactInfo || {}).length;
  const studentInfoErrors = Object.keys(errors.studentInfo || {}).length;
  const employmentInfoErrors = Object.keys(errors.employmentInfo || {}).length;
  const documentUploadErrors = Object.keys(errors.documentUpload || {}).length;
  const termsAndConditionsErrors = Object.keys(
    errors.termsAndConditions || {}
  ).length;
  return (
    <>
      <Tooltip target=".verticalUserSubMenuToolTip" />
      <div className="verticalUserSubMenu">
        <ul className="flex flex-col items-center gap-5">
          <li
            className="mt-5 verticalUserSubMenuToolTip"
            data-pr-tooltip="Personal Info"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() =>
                dispatch(setUserSubMenu(userConstants.PERSONAL_INFO))
              }
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "personalInfo" &&
                "text-3xl text-blue-600 bg-white "
              }   `}
            >
              <i className="p-overlay-badge">
                {personalInfoErrors > 0 && (
                  <Badge severity="danger" value={personalInfoErrors}></Badge>
                )}
                <SiAwssecretsmanager />
              </i>
            </RenderButtonChildren>
          </li>

          <li
            className="verticalUserSubMenuToolTip"
            data-pr-tooltip="Contact Info"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() =>
                dispatch(setUserSubMenu(userConstants.CONTACT_INFO))
              }
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "contactInfo" &&
                "text-3xl text-blue-600 bg-white"
              }   `}
            >
              <i className="p-overlay-badge">
                {contactInfoErrors > 0 && (
                  <Badge severity="danger" value={contactInfoErrors}></Badge>
                )}
                <GrContactInfo />
              </i>
            </RenderButtonChildren>
          </li>

          <li
            className={`verticalUserSubMenuToolTip ${
              selectedEmploymentStatus === userConstants.STUDENT_INFO_RADIO
                ? "block"
                : "hidden"
            } `}
            data-pr-tooltip="Student Info"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() =>
                dispatch(setUserSubMenu(userConstants.STUDENT_INFO))
              }
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "studentInfo" &&
                "text-3xl text-blue-600 bg-white "
              }   `}
            >
              <i className="p-overlay-badge">
                {studentInfoErrors > 0 && (
                  <Badge severity="danger" value={studentInfoErrors}></Badge>
                )}
                <PiStudentBold />
              </i>
            </RenderButtonChildren>
          </li>

          <li
            className={`verticalUserSubMenuToolTip ${
              selectedEmploymentStatus === userConstants.EMPLOYMENT_INFO_RADIO
                ? "block"
                : "hidden"
            } `}
            data-pr-tooltip="Employment Info"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() =>
                dispatch(setUserSubMenu(userConstants.EMPLOYMENT_INFO))
              }
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "employmentInfo" &&
                "text-3xl text-blue-600 bg-white "
              }   `}
            >
              <i className="p-overlay-badge">
                {employmentInfoErrors > 0 && (
                  <Badge severity="danger" value={employmentInfoErrors}></Badge>
                )}
                <MdWorkOutline />
              </i>
            </RenderButtonChildren>
          </li>

          <li
            className="verticalUserSubMenuToolTip"
            data-pr-tooltip="Document Upload"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() =>
                dispatch(setUserSubMenu(userConstants.DOCUMENT_UPLOAD))
              }
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "documentUpload" &&
                "text-3xl text-blue-600 bg-white"
              }   `}
            >
              <i className="p-overlay-badge">
                {documentUploadErrors > 0 && (
                  <Badge severity="danger" value={documentUploadErrors}></Badge>
                )}
                <FcDocument />
              </i>
            </RenderButtonChildren>
          </li>
          <li
            className="verticalUserSubMenuToolTip"
            data-pr-tooltip="Terms & Conditions"
            data-pr-position="right"
          >
            <RenderButtonChildren
              onClick={() => dispatch(setUserSubMenu("t&c"))}
              className={`text-2xl font-bold p-2 transition rounded-2xl ${
                userSubMenu == "t&c" && "text-3xl text-blue-600 bg-white"
              }   `}
            >
              <i className="p-overlay-badge">
                {termsAndConditionsErrors > 0 && (
                  <Badge
                    severity="danger"
                    value={termsAndConditionsErrors}
                  ></Badge>
                )}
                <PiHandshake />
              </i>
            </RenderButtonChildren>
          </li>
        </ul>
      </div>
    </>
  );
};

export default VerticalUserSubMenu;
