import { zodResolver } from "@hookform/resolvers/zod";
import React, { useCallback, useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import type z from "zod";
import { useNavigate } from "react-router-dom";
import {
  RenderCheckBox,
  RenderFloatInputPrime,
  RenderLabelDropDownInputPrime,
  RenderLabelMultiSelectInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import { Button } from "primereact/button";
import { BreadCrumb } from "primereact/breadcrumb";
import {
  setIdToDelete,
  setIsBulkDelete,
  setShowDeleteConfirm,
} from "../../../store/Customers/action";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import type { RootState } from "../../../store";
import CustomLoader from "../../../shared/CustomLoaderModel";
import CustomErrorModel from "../../../shared/CustomErrorModel";
import { useParams } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { ConfirmDeleteModel } from "../../../shared/ConfirmDeleteModel";
import { createSelector } from "@reduxjs/toolkit";
import { ROUTER } from "../../../Routes/NavigationRoute";
import { createEditDealerDefaultValues } from "../../../config/defaultValues";

import {
  initiateContactPost,
  initiateDealerItemFetch,
  initiateDealerPost,
  initiateDropdownFetch,
  initiateFileDelete,
  initiateFileFetch,
  initiateFileUpload,
  initiatePutDealerItem,
  setFileURL,
  setMapAddress,
} from "../../../store/action";
import { dealerFormSchema } from "../../../Schema/DealerSchema";
import {
  handleFileRejection,
  mapFormValuesToContactDealerPayload,
  mapFormValuesToCreateDealerPayload,
  paymentOptions,
  switchToastMessage,
} from "../../../helper/HelperFunction/Dealer/Dealer";
import { MapComponent } from "../../../helper/HelperComponents/MapComponent";
import { FileUploadComponent } from "../../../helper/HelperComponents/FileUploadComponent";
import { DealerContactDetails } from "../../../helper/HelperComponents/DealerContactDetails";

export type dealerFormData = z.infer<typeof dealerFormSchema>;

const CreateEditDealer: React.FC = () => {
  const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);
  const selectDealerState = (state: RootState) => state.dealerReducer;

  const selectDealerDetails = createSelector([selectDealerState], (dealer) => ({
    toastMessage: dealer.toastMessage,
    contactDetails: dealer.contactDetails,
    mappedDealerEditDetails: dealer.mappedDealerEditDetails,
    dealerItem: dealer.dealerItem,
    showDeleteConfirm: dealer.showDeleteConfirm,
    dealerIdToDelete: dealer.idToDelete,
    taxListResponse: dealer.taxList,
    vehicleBrandListResponse: dealer.vehicleBrandList,
    fetchedDealerEditDetails: dealer.fetchedDealerEditDetails,
    isLoading: dealer.isLoading,
    errorMsg: dealer.errorMsg,
  }));

  const {
    toastMessage,
    mappedDealerEditDetails,
    showDeleteConfirm,
    dealerIdToDelete,
    taxListResponse,
    vehicleBrandListResponse,
    fetchedDealerEditDetails,
    isLoading,
    errorMsg,
  } = useSelector(selectDealerDetails);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileURL = useSelector(
    (state: RootState) => state.commonReducer.fileURL
  );
  const mapAddress: string = useSelector(
    (state: RootState) => state.commonReducer.mapAddress
  );

  const { dealerId } = useParams();
  const items = [{ label: `${dealerId ? "Edit" : "Create"}` }];
  const home = { label: "Dealers", url: ROUTER.DEALERS };

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<dealerFormData>({
    defaultValues: createEditDealerDefaultValues(),
    mode: "onChange",
    resolver: zodResolver(dealerFormSchema),
  });

  const onSubmit: SubmitHandler<dealerFormData> = async (dealerDetails) => {
    const formattedDealerDetails =
      mapFormValuesToCreateDealerPayload(dealerDetails);

    if (dealerId) {
      if (uploadedFile) {
        dispatch(
          initiateFileUpload({
            file: uploadedFile,
            personId: dealerId,
            fileType: "Profile",
            person: "dealer",
          })
        );
      }
      const formattedContactDealerDetails = mapFormValuesToContactDealerPayload(
        dealerDetails,
        fetchedDealerEditDetails
      );

      if (formattedContactDealerDetails.contactDetails?.length) {
        dispatch(initiateContactPost(formattedContactDealerDetails));
      }

      dispatch(initiatePutDealerItem(formattedDealerDetails, dealerId));
      return;
    }

    dispatch(
      initiateDealerPost(formattedDealerDetails, uploadedFile, "dealer")
    );
  };

  const onDelete = () => {
    dispatch(setIdToDelete(Number(dealerId)));
    dispatch(setIsBulkDelete(false));
    dispatch(setShowDeleteConfirm(true));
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
      await dispatch(initiateFileDelete(id, "dealer"));
    }
    dispatch(setFileURL(null));
    handleDeleteCancel();
    showToast("Image Deleted Successfully", "success");
  };

  const handleDeleteCancel = () => {
    dispatch(setShowDeleteConfirm(false));
    dispatch(setIdToDelete(null));
  };

  const handleReset = () => {
    reset();
    setUploadedFile(null);
    dispatch(setFileURL(""));
    dispatch(setMapAddress(""));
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
    handleReset();
    dispatch(initiateDropdownFetch("dealer"));
    if (dealerId) {
      dispatch(initiateDealerItemFetch(dealerId, "dealer"));
      dispatch(initiateFileFetch(dealerId, "dealer"));
    }
    if (!dealerId) {
      reset();
    }
  }, [dealerId]);

  useEffect(() => {
    if (dealerId && Object.keys(mappedDealerEditDetails).length != 0) {
      reset(mappedDealerEditDetails);
    }
  }, [mappedDealerEditDetails]);

  useEffect(() => {
    if (!(errorMsg.length > 0) && toastMessage.msg) {
      switchToastMessage(toastMessage, fetchedDealerEditDetails.userId,navigate,dispatch);
    }
  }, [toastMessage.msg]); 

  useEffect(() => {
    handleFileRejection(fileRejections);
  }, [fileRejections]);


  return (
    <div className="customer p-5 pt-3 formWrap">
      {isLoading && <CustomLoader />}
      {errorMsg.length > 0 && (
        <CustomErrorModel
          messages={errorMsg}
          onClose={false}
        />
      )}
      <ConfirmDeleteModel
        isOpen={showDeleteConfirm}
        IdToDelete={dealerIdToDelete}
        handleDelete={handleDeleteFile}
        handleDeleteCancel={handleDeleteCancel}
        deleteContent="Image"
      />

      <div className="customer customerHeader flex justify-between flex-wrap gap-1 items-center mb-5">
        <h1 className="text-2xl font-bold">
          {dealerId ? "Edit Dealer" : "Create Dealer"}
        </h1>

        <BreadCrumb model={items} home={home} />
      </div>

      <form className="customer form" onSubmit={handleSubmit(onSubmit)}>
        <div className="customer customerGrid grid grid-cols-1 md:grid-cols-4 gap-7 items-center md:gap-6">
          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Name"
            name="name"
            watch={watch}
            register={register}
            errors={errors.name?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Dealer Code"
            name="dealerCode"
            watch={watch}
            register={register}
            errors={errors.dealerCode?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="GST Number"
            name="gstNumber"
            watch={watch}
            register={register}
            errors={errors.gstNumber?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            disabled={dealerId ? true : false}
            type="number"
            className="w-full"
            label="Mobile Number"
            name="phoneNumber"
            watch={watch}
            register={register}
            errors={errors.phoneNumber?.message}
          />
          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            type="number"
            className="w-full"
            label="Alternate Number"
            name="alternateNumber"
            watch={watch}
            register={register}
            errors={errors.alternateNumber?.message}
            isSpan={false}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="User Name"
            name="userName"
            watch={watch}
            register={register}
            errors={errors.userName?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            disabled={dealerId ? true : false}
            className="w-full"
            label="Official Email"
            name="email"
            watch={watch}
            register={register}
            errors={errors.email?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Credit Amount"
            name="creditAmount"
            type="number"
            register={register}
            watch={watch}
            errors={errors.creditAmount?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Credit Days"
            name="creditDays"
            type="number"
            watch={watch}
            register={register}
            errors={errors.creditDays?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="City"
            name="city"
            watch={watch}
            register={register}
            errors={errors.city?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Pincode"
            name="pincode"
            watch={watch}
            register={register}
            errors={errors.pincode?.message}
          />

          <RenderFloatInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Region"
            name="region"
            watch={watch}
            register={register}
            errors={errors.region?.message}
          />
          <RenderLabelMultiSelectInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Vehicle Brand"
            name="vehicleBrandMapList"
            placeholder="Vehicle Brands"
            options={vehicleBrandListResponse?.map((vehicleBrand: any) => {
              return { label: vehicleBrand.name, value: vehicleBrand.id };
            })}
            control={control}
          />
          <RenderLabelDropDownInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full "
            label="Tax Type"
            name="taxTypeId"
            placeholder="--Select Type--"
            options={taxListResponse?.map((tax: any) => {
              return { label: tax.taxName, value: tax.id };
            })}
            control={control}
          />

          <RenderLabelDropDownInputPrime<dealerFormData>
            errorClassName="text-red-500 text-xs pt-1 pl-1"
            className="w-full"
            label="Payment Type"
            name="paymentType"
            placeholder="--Select Type--"
            options={paymentOptions}
            control={control}
            error={errors.paymentType?.message}
          />
          <div></div>
          <div className="flex gap-5 flex-wrap md:justify-center   ">
            <RenderCheckBox<dealerFormData>
              label="Send Sms"
              name="sendSms"
              control={control}
            />
            <RenderCheckBox<dealerFormData>
              label="Send Email"
              name="sendEmail"
              control={control}
            />
          </div>

          <div className="flex gap-5 flex-wrap  md:justify-center ">
            <RenderCheckBox<dealerFormData>
              label="Whatsapp"
              name="sendWhatsapp"
              control={control}
            />
            <RenderCheckBox<dealerFormData>
              label="Lockout Enabled"
              name="lockoutEnabled"
              control={control}
            />
          </div>

          <div className="flex gap-5 flex-wrap md:gap-2 md:justify-center  ">
            <RenderCheckBox<dealerFormData>
              label="Is Active"
              name="isActive"
              control={control}
            />
            <RenderCheckBox<dealerFormData>
              label="Is Verified"
              name="isVerfied"
              control={control}
            />
          </div>
          <div className="md:justify-center">
            <RenderCheckBox<dealerFormData>
              label="Feedback Required"
              name="feedbackRequired"
              control={control}
            />
          </div>
        </div>

        <div className="mt-6">
          <RenderFloatInputPrime<dealerFormData>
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
        {mapAddress && <MapComponent mapAddress={mapAddress} />}

        <div className="mt-4">
          <FileUploadComponent
            fileURL={fileURL}
            uploadedFile={uploadedFile}
            isDragActive={isDragActive}
            getRootProps={getRootProps}
            getInputProps={getInputProps}
            open={open}
            onDelete={onDelete}
          />
        </div>
        {dealerId && (
          <DealerContactDetails
            watch={watch}
            register={register}
            errors={errors}
            trigger={trigger}
            control={control}
          />
        )}

        <div className="mt-5 gap-5 flex justify-end">
          <Button
            label={`${dealerId ? "Update Dealer" : "Create Dealer"}`}
            className="dealer submitButton shadow-md transition duration-300 ease-in-out hover:scale-105"
            type="submit"
            severity="info"
            raised
          />
          <Button
            label={`${dealerId ? "Cancel" : "Reset"}`}
            onClick={() =>
              dealerId ? navigate(ROUTER.DEALERS) : handleReset()
            }
            className="dealer submitButton shadow-md transition duration-300 ease-in-out hover:scale-105"
            type="button"
            severity="secondary"
            raised
          />
        </div>
      </form>
    </div>
  );
};

export default CreateEditDealer;
