import type { userSubMenuProps } from "../../../Type/Users/userType";
import type { userFormData } from "./CreateEditUser";
import {
  RenderButtonChildren,
  RenderInputPrime,
  RenderLabelDropDownInputPrime,
  RenderLabelMultiSelectInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import { useDispatch } from "react-redux";
import { setUserSubMenu } from "../../../store/action";
import { IoMdArrowBack } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";
import {
  departments,
  employmentTypes,
  universalSkills,
  userConstants,
  yearsOfExperience,
} from "../../../helper/HelperFunction/Users/userFunction";


const EmployedInfo = ({
  register,

  errors,
  control,
}: userSubMenuProps<userFormData>) => {
 
  const dispatch = useDispatch();
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-center md:gap-6 m-6">
        <RenderInputPrime<userFormData>
          placeholder="Enter Company Name"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Company Name"
          name="employmentInfo.companyName"
          control={control}
          register={register}
          errors={errors.employmentInfo?.companyName?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Employee ID"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Employee ID"
          name="employmentInfo.employeeId"
          control={control}
          register={register}
          errors={errors.employmentInfo?.employeeId?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Office Email"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Office Email"
          name="employmentInfo.officeEmail"
          control={control}
          register={register}
          errors={errors.employmentInfo?.officeEmail?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Job Title"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Job Title"
          name="employmentInfo.jobTitle"
          control={control}
          register={register}
          errors={errors.employmentInfo?.jobTitle?.message}
        />

        <RenderLabelDropDownInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Employment Type"
          name="employmentInfo.employmentType"
          placeholder="--Select Employment Type--"
          options={employmentTypes}
          control={control}
        />

        <RenderLabelDropDownInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Department"
          name="employmentInfo.department"
          placeholder="--Select Department--"
          options={departments}
          control={control}
        />

        <RenderLabelDropDownInputPrime<userFormData>
          placeholder="Enter Years of Experience"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          options={yearsOfExperience}
          label="Years of Experience"
          name="employmentInfo.yearsOfExperience"
          control={control}
        />

        <RenderInputPrime<userFormData>
            placeholder="Enter Work Location"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Work Location"
          name="employmentInfo.workLocation"
          control={control}
          register={register}
          errors={errors.employmentInfo?.workLocation?.message}
        />

        <RenderLabelMultiSelectInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Technical Skills"
          name="employmentInfo.technicalSkills"
          placeholder="--Select Skills--"
          options={universalSkills}
          control={control}
        />
      </div>

      <div className="flex justify-end gap-10 mr-15 mt-5">
        <RenderButtonChildren
          onClick={() => dispatch(setUserSubMenu(userConstants.CONTACT_INFO))}
      className="flex-center gap-3 text-base md:text-lg bg-blue-100 text-blue-700 rounded-2xl px-4 py-2 transition hover:bg-blue-200 hover:scale-105"
        >
          <IoMdArrowBack />
          <span>Previous</span>
        </RenderButtonChildren>

        <RenderButtonChildren
          onClick={() => dispatch(setUserSubMenu(userConstants.DOCUMENT_UPLOAD))}
          className={`px-5 py-2 rounded-2xl text-white flex-center gap-2 transition bg-blue-600 hover:bg-blue-700 hover:scale-105`}
        >
          <span>Next</span>
          <GrLinkNext />
        </RenderButtonChildren>
      </div>
    </div>
  );
};

export default EmployedInfo;
