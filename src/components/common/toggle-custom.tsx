import Icons from "../../constants/icons";

type TToggleCustomProps = {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
};
export default function ToggleCustom({
  enabled,
  onToggle,
}: TToggleCustomProps) {
  return (
    <label className="relative inline-flex items-center cursor-pointer w-15 h-6">
      <input
        type="checkbox"
        className="sr-only"
        checked={enabled}
        onChange={() => onToggle(!enabled)}
      />

      <div
        className={`absolute w-full h-6 rounded-full transition-colors ${enabled ? "bg-green-500" : "bg-gray-300"}`}
      ></div>

      {enabled ? (
        <span className="absolute left-1.5  top-1/2 -translate-y-1/2 text-[10px] text-white font-semibold">
          Active
        </span>
      ) : (
        <span className="absolute right-1.5  top-1/2 -translate-y-1/2 text-[10px] text-gray-400 font-semibold">
          Block
        </span>
      )}

      <div
        className={`flex justify-center items-center absolute top-1 left-0 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? "translate-x-10" : "translate-x-1"}`}
      >
        {enabled ? (
          <Icons.IoIosCheckmark className="text-green-600" />
        ) : (
          <Icons.IoIosClose className="text-gray-400" />
        )}
      </div>
    </label>
  );
}
