
import { dealerContactDetailsDefaultValue } from "../../config/defaultValues";
import { FcContacts } from "react-icons/fc";
import {  useFieldArray, } from "react-hook-form";
import {
  RenderButtonChildren,
  RenderCheckBox,
  RenderFloatInputPrime,
} from "./HelperComponent";
import { RiCloseLargeFill } from "react-icons/ri";
import { BsPersonAdd } from "react-icons/bs";
import { useDispatch } from "react-redux";
import type { DealerContactDetailsProps } from "../../Type/Dealers/dealerType";
import type { dealerFormData } from "../../Screens/Protected/Dealers/CreateEditDealer";
import { initiateDeleteContactItem } from "../../store/action";

export const DealerContactDetails = ({
  watch,
  control,
  register,
  errors,
  trigger,
}: DealerContactDetailsProps<dealerFormData>) => {

  const dispatch=useDispatch();



  const { fields, append, remove } = useFieldArray({
    name: "contacts",
    control,
  });


  const handleRemove=(contactId:number,index:number)=>{
    if(!contactId){
      remove(index);
      return;
    }
    dispatch(initiateDeleteContactItem(contactId));
     remove(index);
  }



  const addContactRow = async () => {
    const isValid = await trigger('contacts');

    if (isValid) {
      append(dealerContactDetailsDefaultValue());
    }
  };

  return (
   <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl my-6 p-6 shadow-lg">
  <div className="pb-4 border-b border-gray-200">
    <h1 className="text-3xl font-bold text-gray-700 flex items-center gap-2">
      <FcContacts /> Contact Details
    </h1>
    <p className="text-sm text-grey-500 mt-1">
      Add or update your contact information below.
    </p>
  </div>

  {fields.map((field, index) => (
    <div
      key={field.id}
      className="bg-white p-5 pt-7 mt-5 rounded-xl shadow-sm border border-green-100 hover:shadow-md transition-shadow duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        <RenderFloatInputPrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Name"
          name={`contacts.${index}.name`}
          watch={watch}
          register={register}
          errors={errors.contacts?.[index]?.name?.message}
        />

        <RenderFloatInputPrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Designation"
          name={`contacts.${index}.designation`}
          watch={watch}
          register={register}
          errors={errors.contacts?.[index]?.designation?.message}
        />

        <RenderFloatInputPrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          type="number"
          className="w-full"
          label="Mobile Number"
          name={`contacts.${index}.mobileNumber`}
          watch={watch}
          register={register}
          errors={errors.contacts?.[index]?.mobileNumber?.message}
        />

        <RenderFloatInputPrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Email"
          name={`contacts.${index}.email`}
          watch={watch}
          register={register}
          errors={errors.contacts?.[index]?.email?.message}
        />

        <RenderFloatInputPrime
          errorClassName="text-red-500 text-xs pt-1 pl-1"
          className="w-full"
          label="Alternate Number"
          name={`contacts.${index}.alternateNumber`}
          watch={watch}
          register={register}
          isSpan={false}
          errors={errors.contacts?.[index]?.alternateNumber?.message}
        />

        <div className="flex items-center gap-4 mt-2">
          <RenderCheckBox
            label="Send Sms"
            name={`contacts.${index}.sendSms`}
            control={control}
          />
          <RenderCheckBox
            label="Send Email"
            name={`contacts.${index}.sendEmail`}
            control={control}
          />
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <RenderButtonChildren
          type="button"
          onClick={() => handleRemove(field.contactId??0,index)}
          className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-full shadow-sm flex items-center gap-1 transition-all"
          title="Remove Contact"
        >
          <RiCloseLargeFill className="my-0" /> Remove
        </RenderButtonChildren>
      </div>
    </div>
  ))}

  <div className="flex justify-end mt-6">
    <RenderButtonChildren
      title="Add Contact"
      className="bg-gradient-to-r from-green-400 to-green-500 text-white flex items-center gap-2 rounded-full py-2 px-6 shadow-md hover:scale-105 hover:shadow-lg transition-all"
      type="button"
      onClick={addContactRow}
    >
      <BsPersonAdd /> Add Contact
    </RenderButtonChildren>
  </div>
</div>

  );
};
