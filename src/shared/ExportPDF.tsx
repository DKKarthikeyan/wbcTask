import jsPDF from "jspdf";
import { RenderButtonChildren } from "../helper/HelperComponents/HelperComponent";
import { FaFilePdf } from "react-icons/fa";
import autoTable from "jspdf-autotable";

const exportPDFHelper = (
  exportColumns: { title: string; dataKey: string }[],
  data: any,
  exportName: string
) => {
  const doc = new jsPDF();

    autoTable(doc, {
    head: [exportColumns.map((col) => col.title)],
    body: data.map((row: any) =>
      exportColumns.map((col) => {
        const value = row[col.dataKey];
        if (value === true) return "Yes";
        if (value === false) return "No";
        return value ?? ""; 
      })
    ),
    startY: 20,
    theme: "grid",
    headStyles: { fillColor: [41, 128, 185], textColor: 255 },
  });

  doc.save(`${exportName}.pdf`);
};

const ExportPDF = ({
  exportColumns,
  data,
  exportName,
}: {
  exportColumns: any;
  data: any;
  exportName: string;
}) => {
  return (
    <RenderButtonChildren
      onClick={() => exportPDFHelper(exportColumns, data, exportName)}
      className="p-2 bg-red-600 text-white  flex-center w-full gap-2 rounded-2xl shadow-md  transition duration-300 ease-in-out hover:scale-105 hover:bg-red-500 "
    >
      <FaFilePdf className="text-xl" />
    </RenderButtonChildren>
  );
};

export default ExportPDF;
