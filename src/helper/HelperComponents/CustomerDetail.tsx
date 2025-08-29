export const Detail = ({ label, value }: { label: string; value: any }) => (
  <div className="flex flex-col gap-1 p-3 bg-white/80 rounded-lg shadow-sm border border-[#DBE2EF] hover:bg-[#ece5e5] transition-all">
    <span className="text-xs text-[#3F72AF] font-semibold uppercase tracking-wide">
      {label}
    </span>
    <span className="text-base text-[#112D4E] break-words font-medium">
      {value || "-"}
    </span>
  </div>
);
