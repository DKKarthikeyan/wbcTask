import React, { useEffect } from "react";
import { ForgetPasswordFormSchema } from "../../Schema/ForgetPasswordSchema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RenderInputPrime } from "../../helper/HelperComponents/HelperComponent";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";
import {
  clearError,
  initiateFetchUser,
  initiatePatchUserPassword,
} from "../../store/action";
import type { user } from "../../Type/Register/user";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import { IoMdArrowRoundBack } from "react-icons/io";
import bcrypt from "bcryptjs";
import CustomLoader from "../../shared/CustomLoaderModel";
import CustomErrorModel from "../../shared/CustomErrorModel";
export type forgetPasswordFormData = z.infer<typeof ForgetPasswordFormSchema>;

const ForgetPassword: React.FC = () => {
  const navigate = useNavigate();
  const usersList = useSelector(
    (state: RootState) => state.registerLoginUserDetails.users
  );
  const isLoading = useSelector(
    (state: RootState) => state.registerLoginUserDetails?.loading
  );
  const errorMsg = useSelector(
    (state: RootState) => state.registerLoginUserDetails.error
  );
  const dispatch = useDispatch();
  const {
    register,
    reset,

    handleSubmit,
    formState: { errors },
  } = useForm<forgetPasswordFormData>({
    defaultValues: {
      userName: "",
      password: "",
    },
    resolver: zodResolver(ForgetPasswordFormSchema),
  });

  const onSubmit: SubmitHandler<forgetPasswordFormData> = async (
    forgetPasswordFormDetails
  ) => {
    const matchedUser = usersList.find(
      (user: user) => user.userName == forgetPasswordFormDetails.userName
    );
    if (!matchedUser) {
      showToast("Incorrect UserName", "error");
      reset();
      return;
    }
    const hashedPassword = await bcrypt.hash(
      forgetPasswordFormDetails.password,
      10
    );

    dispatch(
      initiatePatchUserPassword({
        id: matchedUser.id,
        password: hashedPassword,
      })
    );
    showToast("Password Reset Successful", "success");
    navigate("/");
  };

  useEffect(() => {
    dispatch(initiateFetchUser());
  }, []);

  return (
    <div className="forgetPassword wrap">
      {isLoading && <CustomLoader />}
      {errorMsg.length > 0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={() => dispatch(clearError())}
        />
      )}
      <div className="forgetPassword formWrap">
        <form
          action=""
          className="forgetPassword form"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="forgetPassword formHeader">
            <div>
              <button type="button" onClick={() => navigate(-1)}>
                <IoMdArrowRoundBack />
              </button>
            </div>

            <h1>Reset Form</h1>
          </div>

          <RenderInputPrime
            label="Username"
            name="userName"
            placeholder="Enter Username"
            register={register}
            errors={errors.userName?.message}
          />
          <RenderInputPrime
            isConfirmPassword={true}
            label="Password"
            name="password"
            placeholder="Enter Password"
            register={register}
            errors={errors.password?.message}
          />
          <RenderInputPrime
            isConfirmPassword={true}
            label="Confirm Password"
            name="confirmPassword"
            placeholder="Enter Confirm Password"
            register={register}
            errors={errors.confirmPassword?.message}
          />
          <button type="submit" className="forgetPassword submitButton">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
