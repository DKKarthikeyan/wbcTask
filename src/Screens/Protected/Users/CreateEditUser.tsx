import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store";
import PersonalInfo from "./PersonalInfo";
import ContactInfo from "./ContactInfo";
import TermsAndConditions from "./TermsAndConditions";
import DocumentUpload from "./DocumentUpload";
import VerticalUserSubMenu from "./VerticalUserSubMenu";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userFormSchema } from "../../../Schema/UserSchema";
import z from "zod";
import { userFormDefaultValue } from "../../../config/defaultValues";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { BreadCrumb } from "primereact/breadcrumb";
import { useParams } from "react-router-dom";
import EmployedInfo from "./EmployedInfo";
import StudentInfo from "./StudentInfo";
import {
  checkUserExistence,
  prepareUserCreatePayload,
  userConstants,
} from "../../../helper/HelperFunction/Users/userFunction";

import CustomErrorModel from "../../../shared/CustomErrorModel";
import {
  useGetAllUserDetails,

  useGetUserDetails,

  usePostUserDetails,
  useUpdateUserDetails,
} from "../../../Hooks/Users/createEditUserHook";
import CustomLoader from "../../../shared/CustomLoaderModel";

export type userFormData = z.infer<typeof userFormSchema>;

const CreateEditUser: React.FC = () => {
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    trigger,
    setError,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<userFormData>({
    defaultValues: userFormDefaultValue(),
    mode: "onChange",
    resolver: zodResolver(userFormSchema),
    shouldUnregister: false,
    criteriaMode: "all",
  });
  const { userId } = useParams();

  const { data: usersList, isError, error } = useGetAllUserDetails();
  const { data: editUser, isLoading: editUserLoading } = useGetUserDetails(
    userId ?? ""
  );
  const { mutate: submitUser } = usePostUserDetails();
  const { mutate: updateUser } = useUpdateUserDetails();

  const userSubMenu = useSelector(
    (state: RootState) => state.userReducer.userSubMenu
  );
    const isVerticalMenuCollapsed = useSelector(
    (state: RootState) => state.menuReducer.isVerticalMenuCollapsed
  );



  const onSubmit: SubmitHandler<userFormData> = async (userFormDetails) => {
  
    const formattedUserFormDetails = prepareUserCreatePayload(userFormDetails);
    if (userId) {
      updateUser({ userId, userDetails: formattedUserFormDetails });
      return;
    }

    const errors = checkUserExistence(usersList, userFormDetails);
    if (errors.length > 0) {
      errors.forEach((err) => {
        setError(err.field as any, { message: err.message });
      });
      return;
    }
    submitUser(formattedUserFormDetails);
    reset();
  };

  useEffect(() => {
    reset(editUser);
  }, [editUser]);

  

  const items = [{ label: `${userId ? "Edit" : "Create"}` }];
  const home = { label: "Users", url: ROUTER.USERS };


  return (
    <div>
      {editUserLoading && <CustomLoader />}
      {isError && (
        <CustomErrorModel messages={[error.message]} onClose={false} />
      )}
      <div className={`createEditUserHeader ${isVerticalMenuCollapsed ? "w-6/12":""}`}>
        <div>
          <h1 className="text-2xl">New User</h1>
        </div>
        <div>
          <BreadCrumb
            className="createEditUserBreadCrumb"
            model={items}
            home={home}
          />
        </div>
      </div>
      <VerticalUserSubMenu errors={errors} watch={watch} />

      <div className="ml-25 mt-20">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <div
            className={
              userSubMenu === userConstants.PERSONAL_INFO
                ? "block"
                : "hidden"
            }
          >
            <PersonalInfo
              trigger={trigger}
              setValue={setValue}
              register={register}
              watch={watch}
              control={control}
              errors={errors}
            />
          </div>
          <div
            className={
              userSubMenu === userConstants.CONTACT_INFO ? "block" : "hidden"
            }
          >
            <ContactInfo
              trigger={trigger}
              setValue={setValue}
              register={register}
              watch={watch}
              clearErrors={clearErrors}
              control={control}
              setError={setError}
              errors={errors}
            />
          </div>
          <div
            className={
              userSubMenu === userConstants.STUDENT_INFO ? "block" : "hidden"
            }
          >
            <StudentInfo
              trigger={trigger}
              setValue={setValue}
              register={register}
              watch={watch}
              control={control}
              errors={errors}
            />
          </div>
          <div
            className={
              userSubMenu === userConstants.EMPLOYMENT_INFO
                ? "block"
                : "hidden"
            }
          >
            <EmployedInfo
              trigger={trigger}
              setValue={setValue}
              register={register}
              watch={watch}
              control={control}
              errors={errors}
            />
          </div>
          <div
            className={
              userSubMenu === userConstants.DOCUMENT_UPLOAD
                ? "block"
                : "hidden"
            }
          >
            <DocumentUpload
              trigger={trigger}
              control={control}
              register={register}
              setValue={setValue}
              watch={watch}
              errors={errors}
            />
          </div>
          <div
            className={
              userSubMenu === userConstants.TERMS_AND_CONDITIONS
                ? "block"
                : "hidden"
            }
          >
            <TermsAndConditions
              trigger={trigger}
              register={register}
              watch={watch}
              control={control}
              setValue={setValue}
              errors={errors}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditUser;
