import { User, Users } from "lucide-react";
import type { ViewContactTableProps } from "../../Type/Dealers/dealerType";
import { ViewBooleanField } from "./ViewBooleanField";

export const ViewContactTable: React.FC<ViewContactTableProps> = ({ contacts }) => {
  if (!contacts || contacts.length === 0) {
    return (
      <div className="text-center py-8">
        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No contact details available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-full">
        <thead>
          <tr className="bg-gradient-to-r from-green-50 to-emerald-50 border-b-2 border-green-200">
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 rounded-l-xl">
              Contact #
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
              Name
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
              Designation
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
              Phone Number
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
              Alternate Number
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
              Email
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
              Send SMS
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 rounded-r-xl">
              Send Email
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {contacts.map((contact, index) => (
            <tr
              key={index}
              className="hover:bg-gray-50 transition-colors duration-200 even:bg-gray-50/30"
            >
              <td className="px-4 py-3 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="p-1.5 bg-green-100 rounded-lg mr-2">
                    <User className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  <span className="font-semibold text-gray-900">
                    {index + 1}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-semibold text-gray-900">
                  {contact.name || "Not specified"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-semibold text-gray-900">
                  {contact.designation || "Not specified"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-semibold text-gray-900">
                  {contact.mobileNumber || "Not specified"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-semibold text-gray-900">
                  {contact.alternateNumber || "Not specified"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-semibold text-gray-900">
                  {contact.email || "Not specified"}
                </span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-center">
                <ViewBooleanField label="" value={contact.sendSms} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-center">
                <ViewBooleanField label="" value={contact.sendEmail} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};