type TUploadItemProps = {
  name: string;
  time: string;
  size: string;
  status: "Indexed" | "Uploading";
};
function StatusBadge({ status }: { status: TUploadItemProps["status"] }) {
  const baseClass =
    "px-3 py-1 rounded-xl border text-sm font-medium flex items-center justify-center";
  if (status === "Indexed") {
    return (
      <span
        className={`${baseClass} border-green-500 text-green-500 bg-green-500/10`}
      >
        {status}
      </span>
    );
  }
  return (
    <span
      className={`${baseClass} border-orange-500 text-orange-500 bg-orange-500/10`}
    >
      {status}
    </span>
  );
}

export default function UploadItem({
  name,
  time,
  size,
  status,
}: TUploadItemProps) {
  return (
    <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-2 bg-white ">
      <div className="flex-1">
        <p className="font-handwriting">{name}</p>
      </div>
      <div className="w-16 text-center text-gray-400">{time}</div>
      <div className="w-20 text-center text-gray-400">{size}</div>
      <StatusBadge status={status} />
    </div>
  );
}
