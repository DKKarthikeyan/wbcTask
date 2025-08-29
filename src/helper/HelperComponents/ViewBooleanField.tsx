import { CheckCircle, XCircle } from "lucide-react";
import type { ViewBooleanFieldProps } from "../../Type/Dealers/dealerType";

export const ViewBooleanField: React.FC<ViewBooleanFieldProps> = ({ label, value }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm font-medium text-gray-500">{label}</span>
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        value
          ? "bg-green-100 text-green-800 border border-green-200"
          : "bg-red-100 text-red-800 border border-red-200"
      }`}
    >
      {value ? (
        <CheckCircle className="w-3 h-3 mr-1" />
      ) : (
        <XCircle className="w-3 h-3 mr-1" />
      )}
      {value ? "Yes" : "No"}
    </span>
  </div>
);