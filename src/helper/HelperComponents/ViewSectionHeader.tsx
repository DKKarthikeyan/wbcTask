import type { ViewSectionHeaderProps } from "../../Type/Dealers/dealerType";

export const ViewSectionHeader: React.FC<ViewSectionHeaderProps> = ({
  icon,
  title,
  bgColor,
  iconColor,
}) => (
  <div className="flex items-center mb-5">
    <div className={`p-2.5 ${bgColor} rounded-xl mr-3`}>
      <div className={iconColor}>{icon}</div>
    </div>
    <h2 className="text-xl font-bold text-gray-900">{title}</h2>
  </div>
);
