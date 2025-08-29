import React from "react";
import { recruitmentSchema } from "../../Schema/RecruitmentSchema";
import type z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RenderButton,
  RenderInputPrime,
  RenderInputTextAreaPrime,
  RenderLabelDropDownInputPrime,
  RenderLabelMultiSelectInputPrime,
} from "../../helper/HelperComponents/HelperComponent";
import { recruitmentFormFields } from "../../helper/HelperFunction/RecruitmentHelper";
import { recruitmentFormDefaultValues } from "../../config/defaultValues";

type RecruitmentFormData = z.infer<typeof recruitmentSchema>;
const Recruitment: React.FC = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<RecruitmentFormData>({
    defaultValues: recruitmentFormDefaultValues(),
    resolver: zodResolver(recruitmentSchema),
    mode: "onChange",
  });

  const onSubmit = (data: RecruitmentFormData) => {
    alert("Form submitted!\n" + JSON.stringify(data, null, 2));
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-pink-50 flex items-center justify-center">
      <div className="w-full  bg-white rounded-2xl shadow-2xl p-8 pt-4 border border-purple-100">
        <h1 className="text-3xl font-bold text-purple-700 mb-2 text-center tracking-tight">
          Job Recruitment Form
        </h1>
        <p className="text-gray-500 pb-4 text-center">
          Please fill out the form below to apply for your desired position.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {recruitmentFormFields.map((field) => {
            if (field.type === "input") {
              return (
                <RenderInputPrime<RecruitmentFormData>
                  key={field.name}
                  errorClassName="text-red-500 text-xs pt-1 pl-1"
                  label={field.label}
                  name={field.name as keyof RecruitmentFormData}
                  placeholder={field.placeholder}
                  register={register}
                  control={control}
                  className="w-full"
                  errors={
                    errors[field.name as keyof RecruitmentFormData]?.message
                  }
                />
              );
            }
            if (field.type === "dropdown") {
              return (
                <RenderLabelDropDownInputPrime<RecruitmentFormData>
                  key={field.name}
                  errorClassName="text-red-500 text-xs pt-1 pl-1"
                  label={field.label}
                  name={field.name as keyof RecruitmentFormData}
                  placeholder={field.placeholder}
                  options={field.options}
                  control={control}
                  className="w-full"
                />
              );
            }
            if (field.type === "multiselect") {
              return (
                <RenderLabelMultiSelectInputPrime<RecruitmentFormData>
                  key={field.name}
                  errorClassName="text-red-500 text-xs pt-1 pl-1"
                  label={field.label}
                  name={field.name as keyof RecruitmentFormData}
                  placeholder={field.placeholder}
                  options={field.options ?? []}
                  control={control}
                  className="w-full"
                />
              );
            }
            if (field.type === "textarea") {
              return (
                <RenderInputTextAreaPrime<RecruitmentFormData>
                  key={field.name}
                  label={field.label}
                  name={field.name as keyof RecruitmentFormData}
                  placeholder={field.placeholder}
                  register={register}
                  rows={field.rows ?? 3}
                  cols={field.cols ?? 10}
                  errors={
                    errors[field.name as keyof RecruitmentFormData]?.message
                  }
                />
              );
            }
            return null;
          })}
          <div className="md:col-span-2 flex justify-center mt-6">
            <RenderButton
              type="submit"
              text="Submit Application"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Recruitment;
