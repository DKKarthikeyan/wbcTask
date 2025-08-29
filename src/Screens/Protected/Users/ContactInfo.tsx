import {
  RenderAutoCompletePrime,
  RenderButtonChildren,
  RenderCheckBox,
  RenderInputPrime,
  RenderInputTextAreaPrime,
  RenderLabelRadioInputPrime,
} from "../../../helper/HelperComponents/HelperComponent";
import type { userFormData } from "./CreateEditUser";
import type { userSubMenuProps } from "../../../Type/Users/userType";
import {
  prefferedContact,
  searchStates,
  stateItemTemplate,
  phoneCountries,
  flagItemTemplate,
  flagValueTemplate,
  userConstants,
} from "../../../helper/HelperFunction/Users/userFunction";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store";
import type { AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { setUserSubMenu } from "../../../store/action";
import { GrLinkNext } from "react-icons/gr";
import { IoMdArrowBack } from "react-icons/io";

const ContactInfo = ({
  register,
  watch,
  errors,
  control,
  setError,
  clearErrors,
}: userSubMenuProps<userFormData>) => {
  const filteredStates = useSelector(
    (state: RootState) => state.userReducer.filteredStates
  );
  const dispatch = useDispatch();
  const country = watch("personalInfo.country");
  const selectedEmploymentStatus = watch("personalInfo.employmentStatus");

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7  items-start md:gap-6 m-6">
        <RenderInputPrime<userFormData>
          placeholder="Enter Email"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Email"
          name="contactInfo.email"
          control={control}
          register={register}
          errors={errors.contactInfo?.email?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Alternate Email"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Alternate Email"
          name="contactInfo.alternateEmail"
          isSpan={false}
          control={control}
          register={register}
          errors={errors.contactInfo?.alternateEmail?.message}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Phone Number"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full customPhoneNumber"
          label="Phone Number"
          name="contactInfo.phoneNumber"
          country={country}
          setError={setError}
          clearErrors={clearErrors}
          isSpan={!!country}
          disabled={!country}
          control={control}
          register={register}
          errors={errors.contactInfo?.phoneNumber?.message}
          leadingDropdownOptions={phoneCountries as any}
          leadingDropdownItemTemplate={flagItemTemplate as any}
          leadingDropdownValueTemplate={flagValueTemplate as any}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter Alternate Number"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full customPhoneNumber"
          country={country}
          setError={setError}
          clearErrors={clearErrors}
          label="Alternate Number"
          disabled={!country}
          name="contactInfo.alternateNumber"
          isSpan={false}
          control={control}
          register={register}
          errors={errors.contactInfo?.alternateNumber?.message}
          leadingDropdownOptions={phoneCountries as any}
          leadingDropdownItemTemplate={flagItemTemplate as any}
          leadingDropdownValueTemplate={flagValueTemplate as any}
        />

        <RenderInputTextAreaPrime<userFormData>
          placeholder="Enter Address"
          label="Address"
          name="contactInfo.address"
          register={register}
          errors={errors.contactInfo?.address?.message}
          rows={1}
          cols={20}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter ZipCode"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="ZipCode"
          isSpan={!!country}
          disabled={!country}
          name="contactInfo.zipCode"
          control={control}
          register={register}
          errors={errors.contactInfo?.zipCode?.message}
        />

        <RenderInputTextAreaPrime<userFormData>
          placeholder="Enter Alternate Address"
          label="Alternate Address"
          isSpan={false}
          name="contactInfo.alternateAddress"
          register={register}
          errors={errors.contactInfo?.alternateAddress?.message}
          rows={1}
          cols={20}
        />

        <RenderAutoCompletePrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full "
          label="State"
          inputId="stateId"
          name="contactInfo.state"
          placeholder="--Select State--"
          isSpan={!!country}
          disabled={!country}
          suggestions={filteredStates}
          completeMethod={(e: AutoCompleteCompleteEvent) =>
            searchStates(e, country, dispatch)
          }
          itemTemplate={stateItemTemplate}
          control={control}
        />

        <RenderInputPrime<userFormData>
          placeholder="Enter City Name"
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="City"
          name="contactInfo.city"
          control={control}
          register={register}
          errors={errors.contactInfo?.city?.message}
        />

        <div className="flex flex-col gap-2">
          <RenderLabelRadioInputPrime
            header="Preffered Contact"
            name="contactInfo.prefferedContact"
            control={control}
            options={prefferedContact}
            isRequired
          />
        </div>

        <div className="flex justify-start mt-4 gap-5 flex-wrap  ">
          <RenderCheckBox<userFormData>
            label="I have a Passport"
            name="contactInfo.isPassport"
            control={control}
          />
          <RenderCheckBox<userFormData>
            label="I have a Driving License"
            name="contactInfo.isLicense"
            control={control}
          />
        </div>
      </div>
      <div className="flex justify-end gap-10 mr-15 mt-5">
        <RenderButtonChildren
          onClick={() => dispatch(setUserSubMenu(userConstants.PERSONAL_INFO))}
           className="flex-center gap-3 text-base md:text-lg bg-blue-100 text-blue-700 rounded-2xl px-4 py-2 transition hover:bg-blue-200 hover:scale-105"
        >
          <IoMdArrowBack />
          <span>Previous</span>
        </RenderButtonChildren>

        <RenderButtonChildren
          onClick={() =>
            dispatch(
              setUserSubMenu(
                `${
                  selectedEmploymentStatus
                    ? selectedEmploymentStatus === userConstants.STUDENT_INFO_RADIO
                      ? userConstants.STUDENT_INFO
                      : userConstants.EMPLOYMENT_INFO
                    : userConstants.DOCUMENT_UPLOAD
                }`
              )
            )
          }
          className={`px-5 py-2 rounded-2xl text-white flex-center gap-2 transition bg-blue-600 hover:bg-blue-700 hover:scale-105`}
        >
          <span>Next</span>
          <GrLinkNext />
        </RenderButtonChildren>
      </div>
    </div>
  );
};

export default ContactInfo;
