import Icons from "../../constants/icons";

type SettingValueInputProps = {
  type: "string" | "boolean" | "number";
  value: any;
  onChange: (value: string) => void;
};

function SettingValueInput({ type, value, onChange }: SettingValueInputProps) {
  switch (type) {
    case "string":
      return (
        <textarea
          id="value"
          placeholder="Enter value"
          value={value + ""}
          onChange={(e) => onChange(e.currentTarget.value)}
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
        placeholder-gray-400 dark:placeholder-gray-500
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        outline-none transition-all shadow-sm resize-y"
        />
      );
    case "boolean":
      return (
        <label className="relative inline-flex items-center cursor-pointer w-17 h-6">
          <input
            type="checkbox"
            className="sr-only"
            checked={value as boolean}
            onChange={(e) => onChange(e.currentTarget.checked + "")}
          />

          <div
            className={`absolute w-full h-6 rounded-full transition-colors ${(value as boolean) ? "bg-green-500" : "bg-red-400"}`}
          ></div>

          <span
            className={`absolute ${(value as boolean) ? "left" : "right"}-1.5  top-1/2 -translate-y-1/2 text-[10px] text-white font-semibold`}
          >
            {(value as boolean) ? "Allowed" : "Denied"}
          </span>

          <div
            className={`flex justify-center items-center absolute top-1 left-0 w-4 h-4 bg-white rounded-full transition-transform ${(value as boolean) ? "translate-x-12" : "translate-x-1"}`}
          >
            {(value as boolean) ? (
              <Icons.IoIosCheckmark className="text-green-600" />
            ) : (
              <Icons.IoIosClose className="text-red-400" />
            )}
          </div>
        </label>
      );
    case "number":
      return (
        <input
          id="value"
          type="number"
          placeholder="The value of this setting key"
          value={value + ""}
          onChange={(e) => onChange(e.currentTarget.value)}
          className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
              bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100
              placeholder-gray-400 dark:placeholder-gray-500
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              outline-none transition-all shadow-sm"
        />
      );
  }
}

export default SettingValueInput;
