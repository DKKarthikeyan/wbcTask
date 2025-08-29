import type { ViewInfoFieldProps } from "../../Type/Dealers/dealerType";

export const ViewInfoField: React.FC<ViewInfoFieldProps> = ({
  label,
  value,
  icon,
  fullWidth = false,
}) => (
  <div className={`space-y-1.5 ${fullWidth ? "md:col-span-2" : ""}`}>
    <label className="text-sm font-medium text-gray-500 flex items-center">
      {icon}
      {label}
    </label>
    <p className="text-base font-semibold text-gray-900 bg-gray-50 px-3 py-2.5 rounded-xl border border-gray-200">
      {value || "Not specified"}
    </p>
  </div>
);
