import React, { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema } from "../../Schema/RegisterSchema";
import {
  RenderInputPrime,
  RenderLabelDropDownInputPrime,
  RenderInputTextAreaPrime,
} from "../../helper/HelperComponents/HelperComponent";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import { useDispatch, useSelector } from "react-redux";
import {
  clearError,
  initiateFetchUser,
  initiatePostUser,
} from "../../store/action";
import bcrypt from "bcryptjs";
import type { RootState } from "../../store";
import type { user } from "../../Type/Register/user";
import CustomLoader from "../../shared/CustomLoaderModel";
import CustomErrorModel from "../../shared/CustomErrorModel";

export type registerFormData = z.infer<typeof registerFormSchema>;

const Register: React.FC = () => {
  const usersList =
    useSelector((state: RootState) => state.registerLoginUserDetails.users) ||
    [];
  const isLoading = useSelector(
    (state: RootState) => state.registerLoginUserDetails?.loading
  );
  const errorMsg = useSelector(
    (state: RootState) => state.registerLoginUserDetails.error
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { errors },
  } = useForm<registerFormData>({
    defaultValues: {
      userType: "",
      name: "",
      userName: "",
      mobileNumber: "",
      email: "",
      address: "",
    },
    mode: "onChange",
    resolver: zodResolver(registerFormSchema),
  });
  const { password } = watch();

  useEffect(() => {
    dispatch(initiateFetchUser());
  }, [dispatch]);

  const onSubmit: SubmitHandler<registerFormData> = async (registerDetails) => {
    try {
      const { userName, email, mobileNumber } = registerDetails;

      const isUserNameExists = usersList.some(
        (user: user) => user.userName === userName
      );
      const isEmailExists = usersList.some(
        (user: user) => user.email === email
      );
      const isMobileExists = usersList.some(
        (user: user) => user.mobileNumber === mobileNumber
      );
      let hasError = false;

      if (isUserNameExists) {
        setError("userName", { message: "Username already registered!" });
        hasError = true;
      }
      if (isEmailExists) {
        setError("email", { message: "Email already registered!" });
        hasError = true;
      }
      if (isMobileExists) {
        setError("mobileNumber", {
          message: "Mobile number already registered!",
        });
        hasError = true;
      }

      if (hasError) {
        return;
      }

      const hashedPassword = await bcrypt.hash(registerDetails.password, 10);

      const { confirmPassword, ...rest } = registerDetails;

      const newUser = {
        id: Date.now().toString(),
        ...rest,
        password: hashedPassword,
      };
      dispatch(initiatePostUser(newUser));
      showToast("Registration Completed!", "success");
      navigate("/");
    } catch (error: any) {
      showToast(error.message, "error");
      console.log(error);
    }
    reset();
  };

  if (isLoading) {
    return <CustomLoader />;
  }
  if (errorMsg > 0) {
    return (
      <CustomErrorModel
        messages={errorMsg}
        // onClose={() => dispatch(clearError())}
        onClose={false}
      />
    );
  }

  return (
    <div className="register formWrap">
      <form className="register form" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <h1 className="register heading">Registration</h1>
          <RenderLabelDropDownInputPrime<registerFormData>
            label="User Type"
            name="userType"
            placeholder="--Select Type--"
            options={[
              { label: "Customer", value: "customer" },
              { label: "Dealer", value: "dealer" },
            ]}
            control={control}
          />
          <RenderInputPrime
            label="Name"
            name="name"
                 control={control}
            placeholder="Enter Name"
            register={register}
            errors={errors.name?.message}
          />
          <RenderInputPrime
            label="Mobile Number"
            name="mobileNumber"
                 control={control}
            placeholder="Enter Mobile Number"
            register={register}
            errors={errors.mobileNumber?.message}
          />
          <RenderInputPrime
            label="Username"
            name="userName"
            placeholder="Enter Username"
                 control={control}
            register={register}
            errors={errors.userName?.message}
          />
          <RenderInputPrime
            label="Password"
            name="password"
            isConfirmPassword={true}
                 control={control}
            placeholder="Enter Password"
            register={register}
            errors={errors.password?.message}
          />
          {password && (
            <RenderInputPrime
              label="Confirm Password"
                   control={control}
              name="confirmPassword"
              isConfirmPassword={true}
              placeholder="Confirm Password"
              register={register}
              errors={errors.confirmPassword?.message}
            />
          )}

          <RenderInputPrime
            label="Email"
            name="email"
                 control={control}
            placeholder="Enter Email"
            register={register}
            errors={errors.email?.message}
          />
          <RenderInputTextAreaPrime
            label="Address"
            name="address"
            placeholder="Enter Address"
            register={register}
            errors={errors.address?.message}
            rows={3}
            cols={20}
          />
          <Button
            label="Create account"
            className="register submitButton"
            type="submit"
            severity="secondary"
            raised
          />
          <p className="alreadyHave">
            Already have an account?{" "}
            <span className="loginHere" onClick={() => navigate("/")}>
              Log in here..
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
