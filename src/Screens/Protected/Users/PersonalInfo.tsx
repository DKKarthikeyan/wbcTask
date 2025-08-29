import { useDispatch } from "react-redux";
import {
  RenderButtonChildren,
  RenderCalendarPrime,
  RenderCheckBox,
  RenderInputPrime,
  RenderLabelDropDownInputPrime,
  RenderLabelMultiSelectInputPrime,
  RenderLabelRadioInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import {
  bloodGroups,
  countries,
  employmentStatuses,
  hobbies,
  languagesKnown,
  maritalStatus,
  religions,
  userConstants,
  userGender,
} from "../../../helper/HelperFunction/Users/userFunction";
import type { userSubMenuProps } from "../../../Type/Users/userType";
import type { userFormData } from "./CreateEditUser";
import { GrLinkNext } from "react-icons/gr";
import { setUserSubMenu } from "../../../store/action";
import { useEffect } from "react";

const PersonalInfo = ({
  register,
  watch,
  errors,
  control,
  trigger,
  setValue,
}: userSubMenuProps<userFormData>) => {
  const country = watch("personalInfo.country");
  const employedStatus = watch("personalInfo.employmentStatus");

  useEffect(() => {
    if (country === "United States") {
      setValue("personalInfo.gstNumber", "");
      trigger("personalInfo.gstNumber");
    }
  }, [country]);

  const dispatch = useDispatch();

  return (
    <div>
      <div className="personalInfoContainer mr-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-center md:gap-6 m-6 ">
          <RenderInputPrime<userFormData>
            placeholder="Name"
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Name"
            name="personalInfo.name"
            control={control}
            register={register}
            errors={errors.personalInfo?.name?.message}
          />

          <RenderInputPrime<userFormData>
            placeholder="Father's Name"
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Father's Name"
            control={control}
            name="personalInfo.fatherName"
            register={register}
            errors={errors.personalInfo?.fatherName?.message}
          />

          <RenderInputPrime<userFormData>
            placeholder="Mother's Name"
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Mother's Name"
            control={control}
            name="personalInfo.motherName"
            register={register}
            errors={errors.personalInfo?.motherName?.message}
          />

          <RenderCalendarPrime<userFormData>
            label="Date of Birth"
            name="personalInfo.dateOfBirth"
            disabled={!employedStatus}
            control={control}
            errors={errors.personalInfo?.dateOfBirth?.message}
            placeholder="Select date"
          />

          <RenderLabelDropDownInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Country"
            name="personalInfo.country"
            placeholder="--Select Country--"
            options={countries}
            control={control}
          />

          <RenderInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            placeholder="GST Number"
            className="w-full"
            label="GST Number"
            name="personalInfo.gstNumber"
            disabled={country != "India"}
            isSpan={country != "United States" && !!country}
            register={register}
            control={control}
            errors={errors.personalInfo?.gstNumber?.message}
          />

          <RenderInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            placeholder="PAN/EIN Number"
            className="w-full"
            label="PAN/EIN Number"
            name="personalInfo.panEinNumber"
            control={control}
            register={register}
            disabled={!country}
            isSpan={!!country}
            errors={errors.personalInfo?.panEinNumber?.message}
          />

          <RenderLabelDropDownInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Marital Status"
            name="personalInfo.maritalStatus"
            placeholder="--Select Type--"
            options={maritalStatus}
            control={control}
          />

          <RenderLabelMultiSelectInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            isFilter={true}
            label="Languages Known"
            name="personalInfo.languagesKnown"
            placeholder="--Select Languages--"
            options={languagesKnown}
            control={control}
          />

          <RenderLabelDropDownInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Blood Group"
            isFilter={true}
            name="personalInfo.bloodGroup"
            placeholder="--Select BloodGroup--"
            options={bloodGroups}
            control={control}
          />

          <RenderLabelDropDownInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            isFilter={true}
            label="Religion"
            name="personalInfo.religion"
            placeholder="--Select Religion--"
            options={religions}
            control={control}
          />

          <div className="flex flex-col gap-2">
            <RenderLabelRadioInputPrime
              header="Gender "
              name="personalInfo.gender"
              control={control}
              options={userGender}
              isRequired
            />
          </div>

          <div className="flex flex-col gap-2">
            <RenderLabelRadioInputPrime
              header="Employment Status"
              name="personalInfo.employmentStatus"
              control={control}
              options={employmentStatuses}
              isRequired
            />
          </div>

          <div className="md:justify-center">
            <RenderCheckBox<userFormData>
              label="Disability / Special Needs"
              name="personalInfo.isHandicap"
              control={control}
            />
          </div>
        </div>
        <div className="d-flex mx-4">
          <RenderLabelMultiSelectInputPrime<userFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Hobbies"
            name="personalInfo.hobbies"
            placeholder="--Select Hobbies--"
            customInput={true}
            options={hobbies}
            control={control}
            isSpan={false}
          />
          <p className="text-sm ps-3">Enter your hobbies and hit Enter</p>
        </div>
      </div>

      <div className="flex justify-end mr-10 mt-5">
        <RenderButtonChildren
          onClick={() => dispatch(setUserSubMenu(userConstants.CONTACT_INFO))}
           className={`px-5 py-2 rounded-2xl text-white flex-center gap-2 transition bg-blue-600 hover:bg-blue-700 hover:scale-105`}
        >
          <span>Next</span>
          <GrLinkNext />
        </RenderButtonChildren>
      </div>
    </div>
  );
};

export default PersonalInfo;
