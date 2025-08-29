import { CgFileDocument } from "react-icons/cg";

export const InfoCard = ({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon: string;
}) => (
  <div className="backdrop-blur-lg bg-white/70 rounded-2xl shadow-md border border-blue-100 hover:shadow-blue-400/40 transition-all duration-300">
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4 rounded-t-2xl">
      <div className="flex items-center space-x-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

export const InfoItem = ({
  label,
  value,
  type = "text",
}: {
  label: string;
  value: any;
  type?: string;
}) => {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-200 last:border-b-0 hover:bg-blue-50/40 transition rounded-lg px-2">
      <span className="text-sm font-semibold text-gray-700 sm:w-1/3 mb-1 sm:mb-0">
        {label}:
      </span>
      <span className="text-gray-900 sm:w-2/3">
        {type === "array" && Array.isArray(value) ? (
          <div className="flex flex-wrap gap-2">
            {value.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-900 rounded-full text-xs font-medium shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        ) : type === "boolean" ? (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
              value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {value ? "Yes" : "No"}
          </span>
        ) : type === "date" && value ? (
          new Date(value).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        ) : (
          String(value === "0" ? "Fresher" : value)
        )}
      </span>
    </div>
  );
};

export const DocumentCard = ({
  doc,
}: {
  doc: { type: string; name: string; url: string };
}) => (
  <div className="bg-gradient-to-br from-white to-blue-100 rounded-xl p-5 shadow-md hover:shadow-xl border border-blue-100 hover:-translate-y-1 transition-all duration-300">
    <h4 className="font-semibold text-gray-900 text-lg mb-1">
      {doc.type.charAt(0).toUpperCase() + doc.type.slice(1)}
    </h4>
    <p className="text-sm text-gray-600 mb-4">{doc.name}</p>
    <a
      href={doc.url}
      download={doc.name}
      className="inline-flex items-center px-4 py-2 mt-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition"
    >
      <CgFileDocument className="text-lg mr-2" />
      Download Document
    </a>
  </div>
);
