import type { TStatusBadge } from "../../constants/types";

export default function StatusBadgeCustom({ status, className }: TStatusBadge) {
  const colors: Record<string, string> = {
    Active: "bg-green-100 text-green-700",
    Block: "bg-red-100 text-red-700",
    Indexed: "bg-green-100 text-green-700",
    Uploading: "bg-yellow-100 text-yellow-700",
    Error: "bg-red-100 text-red-700",
    Done: "bg-green-100 text-green-700",
    Progressing: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`inline-flex items-center justify-center 
        px-2 py-1.5 rounded-md min-w-[80px] 
        text-xs font-medium leading-none uppercase
        ${colors[status] || "bg-gray-200 text-gray-600"} ${className}`}
    >
      {status}
    </span>
  );
}
