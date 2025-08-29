import { zodResolver } from "@hookform/resolvers/zod";
import React, { useCallback, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import type z from "zod";
import { useNavigate } from "react-router-dom";
import { customerFormSchema } from "../../../Schema/CustomerSchema";
import {
  RenderCheckBox,
  RenderFloatInputPrime,
  RenderInputPrime,
  RenderLabelDropDownInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import { Button } from "primereact/button";
import { BreadCrumb } from "primereact/breadcrumb";
import {
  clearCustomerError,
  initiateCustomerItemFetch,
  initiateCustomerItemPut,
  initiateCustomerPost,
  initiateTaxListFetch,
  setIdToDelete,
  setIsBulkDelete,
  setShowDeleteConfirm,
  setToastMessage,
} from "../../../store/Customers/action";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import type { RootState } from "../../../store";
import CustomLoader from "../../../shared/CustomLoaderModel";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import { useParams } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { LiaCloudUploadAltSolid } from "react-icons/lia";
import { RiCloseLargeFill } from "react-icons/ri";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import { createSelector } from "@reduxjs/toolkit";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { createEditCustomerDefaultValues } from "../../../config/defaultValues";
import { IoMdSwap } from "react-icons/io";
import { initiateFileDelete, initiateFileFetch, initiateFileUpload, setFileURL, setMapAddress } from "../../../store/action";


export type customerFormData = z.infer<typeof customerFormSchema>;

const CreateCustomer: React.FC = () => {





  const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);
  const selectCustomerState = (state: RootState) => state.customerReducer;

  const selectCustomerDetails = createSelector(
    [selectCustomerState],
    (customer) => ({
      toastMessage: customer.toastMessage,
      taxList: customer.taxList,
      customerItem: customer.customerItem,
      showDeleteConfirm: customer.showDeleteConfirm,
      customerIdToDelete: customer.idToDelete,
      fetchedCustomerEditDetails: customer.fetchedCustomerEditDetails,
      responseCustomerItem: customer.customerItem,
      isLoading: customer.isLoading,
      errorMsg: customer.errorMsg,
    })
  );

  const {
    toastMessage,
    taxList,
    customerItem,
    showDeleteConfirm,
    customerIdToDelete,
    fetchedCustomerEditDetails,
    responseCustomerItem,
    isLoading,
    errorMsg,
  } = useSelector(selectCustomerDetails);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { customerId } = useParams();
  const fileURL=useSelector((state:RootState)=>state.commonReducer.fileURL);
  const mapAddress=useSelector((state:RootState)=>state.commonReducer.mapAddress)

  const items = [{ label: `${customerId ? "Edit" : "Create"}` }];
  const home = { label: "Customers", url: "/customers" };

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<customerFormData>({
    defaultValues: createEditCustomerDefaultValues(),
    mode: "onChange",
    resolver: zodResolver(customerFormSchema),
  });

  const onSubmit: SubmitHandler<customerFormData> = async (customerDetails) => {
    const formattedCustomerDetails = {
      taxTypeId: customerDetails.taxTypeId,
      alternateNumber: customerDetails.alternateNumber,
      feedbackRequired: customerDetails.feedbackRequired,
      user: {
        username: customerDetails.userName,
        name: customerDetails.name,
        email: customerDetails.email,
        address: customerDetails.address,
        dateOfBirth: customerDetails.dateOfBirth,
        gstNumber: customerDetails.gstNumber,
        isActive: customerDetails.isActive,
        isVerfied: customerDetails.isVerfied,
        lockoutEnabled: customerDetails.lockoutEnabled,
        phoneNumber: customerDetails.phoneNumber,
        sendEmail: customerDetails.sendEmail,
        sendSms: customerDetails.sendSms,
        sendWhatsapp: customerDetails.sendWhatsapp,
        weddingDate: customerDetails.weddingDate,
      },
    };

    if (customerId) {
      if (uploadedFile) {
        dispatch(
          initiateFileUpload({
            file: uploadedFile,
            personId: customerItem.id,
            fileType: "Profile",
            person:"customer"
          })
        );
      }

      dispatch(initiateCustomerItemPut(formattedCustomerDetails, customerId));
      showToast("Customer Edited Succesfully", "success");
      navigate(ROUTER.CUSTOMERS);
      return;
    }

    dispatch(initiateCustomerPost(formattedCustomerDetails, uploadedFile,"customer"));
  };

  const handleAddressKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const input = (e.target as HTMLInputElement).value;
      if (input.trim()) {
        dispatch(setMapAddress(input));
      }
    }
  };

  const handleDeleteFile = async (id: number | null) => {
    if (id !== null) {
      await dispatch(initiateFileDelete(id,"customer"));
    }
    dispatch(setFileURL(null));
    handleDeleteCancel();
    showToast("Image Deleted Successfully", "success");
  };

  const handleDeleteCancel = () => {
    dispatch(setShowDeleteConfirm(false));
    dispatch(setIdToDelete(null));
  };

  const onDrop = useCallback((acceptedFiles: any) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      dispatch(setFileURL(acceptedFiles[0].path));
      setUploadedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, fileRejections, isDragActive, open } =
    useDropzone({
      onDrop,
      multiple: false,
      accept: { "image/*": [] },
      maxSize: 2 * 1024 * 1024,
    });

  useEffect(() => {
    dispatch(initiateTaxListFetch("customer"));

    if (customerId) {
      dispatch(initiateCustomerItemFetch(customerId,"customer"));
      dispatch(initiateFileFetch(customerId,"customer"));
    }
    if (!customerId) {
      reset();
    }
  }, [customerId]);

  useEffect(() => {
    if (customerId) {
      reset(fetchedCustomerEditDetails);
      dispatch(
        setMapAddress(responseCustomerItem.user?.extraProperties?.Address ?? "")
      );
    }
  }, [responseCustomerItem]);

  useEffect(() => {
    if (toastMessage.type =="successRedirect" ) {
      showToast(toastMessage, "success");
      navigate(ROUTER.CUSTOMERS);
      dispatch(setToastMessage({msg:""}));
    }
  }, [toastMessage.msg]);



  useEffect(() => {
    if (fileRejections.length > 0) {
      fileRejections.forEach(({ errors }) => {
        errors.forEach((err) => {
          if (err.code === "file-too-large") {
            showToast("File is too Large (Max-size : 2MB)", "error");
          } else if (err.code == "file-invalid-type") {
            showToast("File must be of Image type", "error");
          }
        });
      });
    }
  }, [fileRejections]);


  function handleDeleteConfirm() {
    dispatch(setShowDeleteConfirm(true));
  }

  return (
    <div className="customer p-5 pt-3 formWrap">
      {isLoading &&(<CustomLoader/>)}
      {errorMsg.length >0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={false}
        />
      )}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        IdToDelete={customerIdToDelete}
        handleDelete={handleDeleteFile}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="Image"
      />

      <div className="customer customerHeader flex justify-between flex-wrap gap-1 items-center mb-5">
        <h1 className="text-2xl font-bold">
          {customerId ? "Edit Customer" : "Create Customer"}
        </h1>

        <BreadCrumb model={items} home={home} />
      </div>

      <form className="customer form" onSubmit={handleSubmit(onSubmit)}>
        <div className="customer customerGrid grid grid-cols-1 md:grid-cols-4 gap-7 items-center md:gap-6">
          <RenderFloatInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Name"
            name="name"
            watch={watch}
            register={register}
            errors={errors.name?.message}
          />

          <RenderFloatInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Username"
            name="userName"
            watch={watch}
            register={register}
            errors={errors.userName?.message}
          />

          <RenderFloatInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            disabled={customerId ? true : false}
            className={`w-full ${customerId && "hover:cursor-not-allowed"}`}
            label="Email"
            name="email"
            watch={watch}
            register={register}
            errors={errors.email?.message}
          />

          <RenderFloatInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            disabled={customerId ? true : false}
            className={`w-full ${customerId && "hover:cursor-not-allowed"}`}
            label="Mobile Number"
            name="phoneNumber"
            watch={watch}
            register={register}
            errors={errors.phoneNumber?.message}
          />

          <RenderLabelDropDownInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Tax Type"
            name="taxTypeId"
            placeholder="--Select Type--"
            options={[
              { label: taxList[0], value: 1 },
              { label: taxList[1], value: 2 },
              { label: taxList[2], value: 3 },
            ]}
            control={control}
          />

          <RenderInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Date of Birth"
                control={control}
            name="dateOfBirth"
        
            placeholder=""
            register={register}
            type="date"
            errors={errors.dateOfBirth?.message}
            isSpan={false}
          />

          <RenderInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Wedding Date"
                control={control}
            name="weddingDate"
            placeholder=""
            register={register}
            type="date"
            errors={errors.weddingDate?.message}
            isSpan={false}
          />
          <div className="pt-4">
            <RenderFloatInputPrime<customerFormData>
              errorClassName="text-red-500 text-xs pt-1 pl-1"
              className="w-full"
              label="Gst Number"
              name="gstNumber"
              watch={watch}
              register={register}
              errors={errors.gstNumber?.message}
              isSpan={false}
            />
          </div>

          <RenderFloatInputPrime<customerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Alternate Number"
            name="alternateNumber"
            watch={watch}
            register={register}
            errors={errors.alternateNumber?.message}
            isSpan={false}
          />
          <div className="flex gap-5 flex-wrap md:justify-center   ">
            <RenderCheckBox<customerFormData>
              label="Send Sms"
              name="sendSms"
              control={control}
            />
            <RenderCheckBox<customerFormData>
              label="Send Email"
              name="sendEmail"
              control={control}
            />
          </div>

          <div className="flex gap-5 flex-wrap  md:justify-center ">
            <RenderCheckBox<customerFormData>
              label="Whatsapp"
              name="sendWhatsapp"
              control={control}
            />
            <RenderCheckBox<customerFormData>
              label="Lockout Enabled"
              name="lockoutEnabled"
              control={control}
            />
          </div>

          <div className="flex gap-5 flex-wrap md:gap-2 md:justify-center  ">
            <RenderCheckBox<customerFormData>
              label="Is Active"
              name="isActive"
              control={control}
            />
            <RenderCheckBox<customerFormData>
              label="Is Verified"
              name="isVerfied"
              control={control}
            />
            <RenderCheckBox<customerFormData>
              label="Feedback Required"
              name="feedbackRequired"
              control={control}
            />
          </div>
        </div>

        <div className="mt-6">
          <RenderFloatInputPrime<customerFormData>
            onKeyDown={handleAddressKeyDown}
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Address"
            name="address"
            watch={watch}
            register={register}
            errors={errors.address?.message}
          />
          <p className="text-xs pl-1 pt-1">
            Please press the Enter key after entering the address.
          </p>
        </div>

        {/* Map preview */}
        {mapAddress && (
          <iframe
            title="Google Maps"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              mapAddress
            )}&output=embed`}
            width="100%"
            height="300"
            className="mt-4 border"
          />
        )}

        <div className="mt-4">
          <div
            {...getRootProps()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-all"
          >
            <input {...getInputProps()} />
            {fileURL ? (
              <div className="mt-4 relative inline-block">
                <img
                  src={
                    uploadedFile ? URL.createObjectURL(uploadedFile) : fileURL
                  }
                  alt="Preview"
                  className="h-32 object-contain rounded shadow"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(setIdToDelete(Number(customerId)));
                    dispatch(setIsBulkDelete(false));
                    handleDeleteConfirm();
                  }}
                  className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 rounded-full hover:bg-red-700 transition-all"
                  title="Remove image"
                >
                  <RiCloseLargeFill className="my-1" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    open();
                  }}
                  className="absolute top-7 right-1 bg-blue-600 text-white text-xs p-1 rounded-full hover:bg-blue-700 transition-all"
                  title="Switch image"
                >
                  <IoMdSwap />
                </button>
              </div>
            ) : (
              <>
                {isDragActive ? (
                  <div className="flex-center flex-col">
                    <LiaCloudUploadAltSolid className="text-5xl" />
                    <p>Drop the file here...</p>
                  </div>
                ) : uploadedFile && uploadedFile.type.startsWith("image/") ? (
                  <div className="mt-4 relative inline-block">
                    <img
                      src={URL.createObjectURL(uploadedFile)}
                      alt="Preview"
                      className="h-32 object-contain rounded shadow"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedFile(null);
                      }}
                      className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 rounded-full hover:bg-red-700 transition-all"
                      title="Remove image"
                    >
                      <RiCloseLargeFill className="my-1" />
                    </button>
                  </div>
                ) : (
                  <div className="flex-center flex-col">
                    <LiaCloudUploadAltSolid className="text-5xl" />
                    <p>Drag & drop a file here, or click to select a file</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="mt-5 gap-5 flex justify-end">
          <Button
            label={`${customerId ? "Update Customer" : "Create Customer"}`}
            className="customer submitButton shadow-md transition duration-300 ease-in-out hover:scale-105"
            type="submit"
            severity="info"
            raised
          />
          <Button
            label={`${customerId ? "Cancel" : "Reset"}`}
            onClick={() => (customerId ? navigate(ROUTER.CUSTOMERS) : reset())}
            className="customer submitButton shadow-md transition duration-300 ease-in-out hover:scale-105"
            type="button"
            severity="secondary"
            raised
          />
        </div>
      </form>
    </div>
  );
};

export default CreateCustomer;
