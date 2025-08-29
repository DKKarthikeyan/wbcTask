import type { DataTable, DataTableValue } from "primereact/datatable";
import React from "react";

export const ExportCSV = <T extends DataTableValue>({
  dt,
  fileName,
}: {
  dt: React.RefObject<DataTable<T[]> | null>;
  fileName: string;
}) => {
  if (!dt.current) return;

  const data = dt.current.props.value as T[];
  if (!data) return;

  const children = React.Children.toArray(dt.current.props.children)
    .flat()
    .filter(Boolean);

 
  const columnProps = children
    .map((col: any) => col.props)
    .filter((props) => props.field);

  const headers = columnProps.map((c) => c.header);
  const fields = columnProps.map((c) => c.field);


  const rows = data.map((row: any) =>
    fields.map((field) => {
      const val = row[field];
      if (typeof val === "boolean") return val ? "Yes" : "No";
      return val;
    })
  );


  // build CSV string
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  // download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
 
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${fileName}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);


};
