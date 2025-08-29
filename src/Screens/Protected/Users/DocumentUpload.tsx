import { useCallback, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Dropdown } from "primereact/dropdown";
import {
  documentUploadOptions,
  handleUserFileRejection,
  userConstants,
} from "../../../helper/HelperFunction/Users/userFunction";
import type { userSubMenuProps } from "../../../Type/Users/userType";
import type { userFormData } from "./CreateEditUser";
import { RenderButtonChildren } from "../../../helper/HelperComponents/HelperComponent";
import { RiDeleteBin6Line } from "react-icons/ri";
import { showToast } from "../../../helper/HelperFunction/helperFunction";
import { useDispatch } from "react-redux";
import { setUserSubMenu } from "../../../store/action";
import { IoMdArrowBack } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";

type DocumentType = {
  type: string;
  name: string;
  url: string;
};

const DocumentUpload = ({
  setValue,
  watch,
  errors,
}: userSubMenuProps<userFormData>) => {
  const documents: DocumentType[] = watch("documentUpload.documents") ?? [];
  const [selectedType, setSelectedType] = useState<string | null>(null);
const dispatch=useDispatch();

  const selectedEmploymentStatus = watch("personalInfo.employmentStatus");
  const availableOptions = useMemo(() => {
    const used = new Set(documents.map((d) => d.type));
    return documentUploadOptions.filter((opt) => !used.has(opt.value));
  }, [documents]);


  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file || !selectedType) return;

      const isDuplicate = documents.some(
        (d) => d.type === selectedType || d.name === file.name
      );

      if (isDuplicate) {
        showToast("Duplicate documents not allowed", "error");
        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        const base64 = reader.result as string;

        const next = [
          ...documents,
          {
            type: selectedType,
            name: file.name,
            url: base64,
          },
        ];

        setValue("documentUpload.documents", next, {
          shouldDirty: true,
          shouldValidate: true,
        });
      };

      reader.readAsDataURL(file);
    },
    [documents, selectedType, setValue]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      const validFiles = acceptedFiles.filter((file) => {
        if (file.type.startsWith("image/") && file.size > 2 * 1024 * 1024) {
          showToast("Image exceeds 2MB limit", "error");
          return false;
        }
        return true;
      });

      if (validFiles.length > 0) {
        onDrop(validFiles);
      }
    },
    accept: {
      "application/pdf": [".pdf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
    multiple: false,
    disabled: !selectedType,
    maxSize: 5 * 1024 * 1024,
    onDropRejected: handleUserFileRejection,
  });

  // Delete document
  const removeDoc = (type: string) => {
    const next = documents.filter((d) => d.type !== type);
    setValue("documentUpload.documents", next, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  

  return (
    <div className="m-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start md:gap-6">
        <div className="register dropdownOuterBox outerBox md:col-span-1">
          <div className="register label">Select Document to Upload</div>
          <div className="register dropdownInnerBox innerBox">
            <Dropdown
              filter
              value={selectedType}
              options={availableOptions}
              optionLabel="label"
              optionValue="value"
              placeholder="-- Select Document --"
              className="w-full register dropdown"
              onChange={(e) => setSelectedType(e.value)}
            />
          </div>
        </div>

        <div className="md:col-span-2 flex items-end">
          <div
            {...getRootProps()}
            className={`w-full border-2 border-dashed rounded-md p-6 text-center cursor-pointer transition ${
              isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-300"
            } ${!selectedType ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <input {...getInputProps()} />
            <span className="text-gray-600">
              {isDragActive
                ? "Drop the file here..."
                : selectedType
                ? "Drag & drop a file here, or click to browse"
                : "Select a Document Type first"}
            </span>
          </div>
        </div>
      </div>

      {errors?.documentUpload?.documents && (
        <p className="text-red-600 mt-2 text-md pl-2">
          {errors.documentUpload.documents.message as string}
        </p>
      )}

      {documents.length > 0 && (
        <div className="mt-6">
          <table className="min-w-full border-collapse rounded-lg overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-blue-500 text-[#F9F7F7]">
                <th className="text-left p-4 font-semibold">Document</th>
                <th className="text-left p-4 font-semibold">Type</th>
                <th className="text-left p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, index) => (
                <tr
                  key={index}
                  className={`
                    ${index % 2 === 0 ? "bg-[#F9F7F7]" : "bg-[#DBE2EF]"}
                    hover:bg-blue-50 hover:bg-opacity-20
                    transition-colors duration-200
                  `}
                >
                  <td className="p-4 border-b border-[#DBE2EF]">
                    <a
                      href={doc.url}
                      download={doc.name}  
                      className="text-[#3F72AF] hover:text-[#112D4E] underline transition-colors"
                    >
                      {doc.name}
                    </a>
                  </td>
                  <td className="p-4 border-b border-[#DBE2EF] text-[#112D4E]">
                    {
                      documentUploadOptions.find((o) => o.value === doc.type)
                        ?.label
                    }
                  </td>
                  <td className="p-4 border-b border-[#DBE2EF]">
                    <RenderButtonChildren
                      type="button"
                      className="text-red-600 hover:text-red-800  transition hover:scale-105 font-medium flex-center gap-2"
                      onClick={() => removeDoc(doc.type)}
                    >
                      <RiDeleteBin6Line />
                      <span>Delete</span>
                    </RenderButtonChildren>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
        <div className="flex justify-end gap-10 mr-15 mt-5">
              <RenderButtonChildren
                onClick={() =>
                  dispatch(
                    setUserSubMenu(
                      `${
                        selectedEmploymentStatus
                          ? selectedEmploymentStatus === userConstants.STUDENT_INFO_RADIO
                            ? userConstants.STUDENT_INFO
                            : userConstants.EMPLOYMENT_INFO
                          : userConstants.CONTACT_INFO
                      }`
                    )
                  )
                }
  
               className="flex-center gap-3 text-base md:text-lg bg-blue-100 text-blue-700 rounded-2xl px-4 py-2 transition hover:bg-blue-200 hover:scale-105"
              >
                <IoMdArrowBack />
                <span>Previous</span>
              </RenderButtonChildren>
      
              <RenderButtonChildren
                            onClick={() => dispatch(setUserSubMenu(userConstants.TERMS_AND_CONDITIONS))}
              
          className={`px-5 py-2 rounded-2xl text-white flex-center gap-2 transition bg-blue-600 hover:bg-blue-700 hover:scale-105`}
              >
                <span>Next</span>
                <GrLinkNext />
              </RenderButtonChildren>
            </div>
    </div>
  );
};

export default DocumentUpload;
