// DropZoneHelper.tsx
import { LiaCloudUploadAltSolid } from "react-icons/lia";
import { RiCloseLargeFill } from "react-icons/ri";
import { IoMdSwap } from "react-icons/io";
import { RenderButtonChildren } from "./HelperComponent";

interface FileUploadComponentProps {
  fileURL?: string;
  uploadedFile?: File | null;
  isDragActive: boolean;
  getRootProps: () => any;
  getInputProps: () => any;
  open: () => void;
  onDelete: () => void;

}

export const FileUploadComponent: React.FC<FileUploadComponentProps> = ({
  fileURL,
  uploadedFile,
  isDragActive,
  getRootProps,
  getInputProps,
  open,
  onDelete,
}) => {
  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-all"
    >
      <input {...getInputProps()} />

      {isDragActive && (
        <div className="flex-center flex-col">
          <LiaCloudUploadAltSolid className="text-5xl" />
          <p>Drop the file here...</p>
        </div>
      )}

      {fileURL ? (
        <div className="mt-4 relative inline-block">
          <img
            src={uploadedFile ? URL.createObjectURL(uploadedFile) : fileURL}
            alt="Preview"
            className="h-32 object-contain rounded shadow"
          />

          {/* Delete button */}
          <RenderButtonChildren
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 rounded-full hover:bg-red-700 transition-all"
            title="Remove image"
          >
            <RiCloseLargeFill className="my-1" />
          </RenderButtonChildren>

          {/* Switch button */}
          <RenderButtonChildren
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              open();
            }}
            className="absolute top-7 right-1 bg-blue-600 text-white text-xs p-1 rounded-full hover:bg-blue-700 transition-all"
            title="Switch image"
          >
            <IoMdSwap />
          </RenderButtonChildren>
        </div>
      ) : (
        <div className="flex-center flex-col">
          <LiaCloudUploadAltSolid className="text-5xl" />
          <p>Drag & drop a file here, or click to select a file</p>
        </div>
      )}
    </div>
  );
};
