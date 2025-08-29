import { Button } from "primereact/button";

import React, { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import z from "zod";
import { loginFormSchema } from "../../Schema/LoginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RenderCheckBox,
  RenderFloatInputPrime,
} from "../../helper/HelperComponents/HelperComponent";
import { useNavigate } from "react-router-dom";
import { GiAmericanShield } from "react-icons/gi";
import { showToast } from "../../helper/HelperFunction/helperFunction";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import {
  clearError,
  initiateFetchUser,
  initiatePatchToken,
} from "../../store/action";
import type { RootState } from "../../store";
import type { user } from "../../Type/Register/user";
import bcrypt from "bcryptjs";
import CustomErrorModel from "../../shared/CustomErrorModel";
import CustomLoader from "../../shared/CustomLoaderModel";

export type loginFormData = z.infer<typeof loginFormSchema>;

const Login: React.FC = () => {
  const savedUsername = Cookies.get("rememberMeUserName");
  const isLoading = useSelector(
    (state: RootState) => state.registerLoginUserDetails?.loading
  );

  const errorMsg = useSelector(
    (state: RootState) => state.registerLoginUserDetails.error
  );
  const usersList =
    useSelector((state: RootState) => state.registerLoginUserDetails?.users) ||
    [];

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    reset,
    control,
    watch,

    handleSubmit,
    formState: { errors },
  } = useForm<loginFormData>({
    defaultValues: {
      userName: savedUsername || "",
      password: "",
      rememberMe: !!savedUsername,
    },
    resolver: zodResolver(loginFormSchema),
  });

  useEffect(() => {
    dispatch(initiateFetchUser());
  }, [dispatch]);

  const onSubmit: SubmitHandler<loginFormData> = async (loginFormdetails) => {
    const matchedUser: user = usersList.find(
      (user: user) => user.userName === loginFormdetails.userName
    );

    if (!matchedUser) {
      showToast("Invalid Username or Password", "error");
      reset();
      return;
    }
    if (matchedUser) {
      const isPasswordCorrect = await bcrypt.compare(
        loginFormdetails.password,
        matchedUser.password
      );

      if (!isPasswordCorrect) {
        showToast("Invalid Username or Password", "error");
        reset();
        return;
      }
      if (loginFormdetails.rememberMe) {
        Cookies.set("rememberMeUserName", loginFormdetails.userName, {
          expires: 7,
        });
      } else {
        Cookies.remove("rememberMeUserName");
      }

      const generatedToken =
        "eyJhbGciOiJSUzI1NiIsImtpZCI6IkI3Qjk4QzAyNUVDMEZCQkE3Q0QzQzMzNzlEQTFCM0Y1RkIzOEIxRTUiLCJ4NXQiOiJ0N21NQWw3QS03cDgwOE0zbmFHejlmczRzZVUiLCJ0eXAiOiJhdCtqd3QifQ.eyJzdWIiOiIzYTEzYWQ2Yi03MjVmLTVjYjktZGVmYi1mNmU4MDc4NTIzZTMiLCJ1bmlxdWVfbmFtZSI6IlNha3RoaSIsIm9pX3Byc3QiOiJNZWxFcnBfUmVhY3QiLCJvaV9hdV9pZCI6IjNhMTNhZGQzLTQ1NDQtNDdiMi0xNTYzLWE2ZDZkYTEwNDBjNCIsInByZWZlcnJlZF91c2VybmFtZSI6IlNha3RoaSIsImdpdmVuX25hbWUiOiJTYWt0aGkiLCJmYW1pbHlfbmFtZSI6IlNha3RoaXZlbCIsInJvbGUiOlsiRW1wbG95ZWUiLCJTdGRVc2VyIl0sImVtYWlsIjoidmFsbGlAd2Jjc29mdHdhcmVsYWIuY29tIiwiZW1haWxfdmVyaWZpZWQiOiJUcnVlIiwicGhvbmVfbnVtYmVyIjoiNjM3NDQwODgyMSIsInBob25lX251bWJlcl92ZXJpZmllZCI6IlRydWUiLCJjbGllbnRfaWQiOiJNZWxFcnBfUmVhY3QiLCJvaV90a25faWQiOiIzYTFiNmM3NS0zNzQyLTQxMTUtYWJlOC1kODMwYjQ5MjY1ZWEiLCJhdWQiOlsiU2Fhc1NlcnZpY2UiLCJJZGVudGl0eVNlcnZpY2UiLCJBZG1pbmlzdHJhdGlvblNlcnZpY2UiXSwic2NvcGUiOiJvcGVuaWQgSWRlbnRpdHlTZXJ2aWNlIEFkbWluaXN0cmF0aW9uU2VydmljZSBTYWFzU2VydmljZSIsImp0aSI6IjNmOWYzOTYxLTYxZGYtNGMyZi04ZTVkLWJiMzU4ZGRiYWIzYiIsImlzcyI6Imh0dHBzOi8vdWF0Lm1vdW50ZWxlY3Ryb25pY3MuaW4ubW91bnRlbGVjdHJvbmljcy5pbjo0NDQvIiwiZXhwIjoxNzUzOTI2MTQ5LCJpYXQiOjE3NTM4NjEzNDl9.IiVhxAIOLiiaS8zPvHquwk4VKZKG4B_tLU035dvzhFLch2RvyoqlaiA2NxPwRGs7B0s7Cur5h_-3eEtHMmpukP3yNHkMbYwRFv69gGVtv3wSwbjlR2by00z_U6s3ZhUc2LVw_rt0Uq7ubwoEHqJ2P3tb4xQll2zi4osvHmNIQbfW698QwqGkMGPs92z5vLouGRWS_Rh7ok1oYfcWDU0jIvmCvKIfRictTsYJ6VuIwQqwECAoo6Whyf4vkf-kA6eiJzkt6ZPmuoNqfx9qikltRY356liBnSUNKV5bZgI3XgYEiZYIE9_oXlVm8_HtW37I-XbfU53L-vh9RrO_b1VMxA";
      localStorage.setItem("custom_token", generatedToken);
      localStorage.setItem("LoggedInId", matchedUser.id);
      dispatch(
        initiatePatchToken({ id: matchedUser.id, token: generatedToken })
      );
      showToast(
        `Welcome Back ${matchedUser.name
          .slice(0, 1)
          .toUpperCase()
          .concat(matchedUser.name.slice(1))}  `,
        "success"
      );
      reset();
      navigate("/home");
    }
  };

  useEffect(() => {
    localStorage.removeItem("custom_token");
    const isUnAuthorized = localStorage.getItem("unauthorized");
    if (isUnAuthorized) {
      showToast("User not authorized", "info");
      localStorage.removeItem("unauthorized");
    }
  }, []);
  if (isLoading) {
    return <CustomLoader />;
  }
  if (errorMsg) {
    return (
      <CustomErrorModel
        messages={errorMsg}
        onClose={() => dispatch(clearError())}
      />
    );
  }

  return (
    <div className="login loginBackground">
      <div className="login loginWrap">
        <div className="login leftSideWrap">
          <div className="login landingText">
            <h4 className="posterr font-bold">
              <GiAmericanShield />
              Posterr
            </h4>
            <h1 className="text-2xl font-bold">
              Holla, <br /> Welcome Back
            </h1>
            <p>Hey, welcome back to your special place</p>
          </div>

          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <RenderFloatInputPrime
              name="userName"
              label="Username"
              errors={errors.userName?.message}
              register={register}
              watch={watch}
            />
            <RenderFloatInputPrime
              isPassword={true}
              name="password"
              label="Password"
              errors={errors.password?.message}
              register={register}
              watch={watch}
            />

            <div className="login rememberMeRow">
              <RenderCheckBox<loginFormData>
                label="Remember me"
                name="rememberMe"
                control={control}
              />
              <div>
                <p
                  className="forgetPassword"
                  onClick={() => navigate("/forgetPassword")}
                >
                  Forget Password?
                </p>
              </div>
            </div>
            <Button
              label="Sign in "
              className="login submitButton"
              type="submit"
              severity="secondary"
              raised
            />
          </form>
          <p className="dontHaveAccount pt-1.5">
            Don't have an account ?
            <span onClick={() => navigate("/register")} className="signUp ">
              Sign Up
            </span>
          </p>
        </div>
        <div className="login rightSideImageWrap">
          <div className="login rightSideImage"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
