export const booleanBodyTemplate = (value: boolean) => (
  <span
    className={`px-2 py-1 rounded-full text-xs font-medium ${
      value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
    }`}
  >
    {value ? "Yes" : "No"}
  </span>
);

export const activeBodyTemplate = (value: boolean) => (
  <span
    className={`px-2 py-1 rounded-full text-xs font-medium ${
      value ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
    }`}
  >
    {value ? "Active" : "Inactive"}
  </span>
);