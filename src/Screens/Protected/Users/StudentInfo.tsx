import {
  RenderButtonChildren,
  RenderCheckBox,
  RenderInputPrime,
  RenderLabelDropDownInputPrime,
  RenderLabelMultiSelectInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import type { userFormData } from "./CreateEditUser";
import type { userSubMenuProps } from "../../../Type/Users/userType";
import {
  courses,
  extracurricularActivities,
  studentSkills,
  userConstants,
  yearOfStudy,
} from "../../../helper/HelperFunction/Users/userFunction";
import { useDispatch } from "react-redux";
import { IoMdArrowBack } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";
import { setUserSubMenu } from "../../../store/action";

const StudentInfo = ({
  register,
  errors,
  control,
}: userSubMenuProps<userFormData>) => {
  const dispatch = useDispatch();
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-center md:gap-6 m-6">
        <RenderInputPrime<userFormData>
          placeholder="Enter College Name"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="College Name"
          name="studentInfo.collegeName"
          control={control}
          register={register}
          errors={errors.studentInfo?.collegeName?.message}
        />
        <RenderInputPrime<userFormData>
          placeholder="Enter Student ID"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Student ID"
          name="studentInfo.studentId"
          control={control}
          register={register}
          errors={errors.studentInfo?.studentId?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Student Email"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Student Email"
          name="studentInfo.studentEmail"
          control={control}
          register={register}
          errors={errors.studentInfo?.studentEmail?.message}
        />

        <RenderLabelDropDownInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Course"
          name="studentInfo.course"
          placeholder="--Select Course--"
          options={courses}
          control={control}
        />

        <RenderLabelDropDownInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Year of Study"
          name="studentInfo.yearOfStudy"
          placeholder="--Select year--"
          options={yearOfStudy}
          control={control}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Enrollment Number"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Enrollment Number"
          name="studentInfo.enrollmentNumber"
          control={control}
          register={register}
          errors={errors.studentInfo?.enrollmentNumber?.message}
        />

        <RenderLabelMultiSelectInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Skills"
          name="studentInfo.skills"
          placeholder="--Select Skills--"
          options={studentSkills}
          control={control}
        />

        <RenderLabelMultiSelectInputPrime<userFormData>
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="Extra-Curricular Activities"
          name="studentInfo.extracurricularActivities"
          placeholder="--Select Activities--"
          options={extracurricularActivities}
          control={control}
          isSpan={false}
        />
        <div className="md:justify-center">
          <RenderCheckBox<userFormData>
            label="First Graduate"
            name="studentInfo.isFirstGraduate"
            control={control}
          />
        </div>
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

export default StudentInfo;
