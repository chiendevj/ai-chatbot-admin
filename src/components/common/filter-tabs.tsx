import { Role } from "../../constants/enum";

export type TTab = {
  value: string;
  label: string;
};
type TFilterTabProps = {
  label?: string;
  tabs: TTab[];
  selectedTab: string;
  onSelect: (value: string) => void;
  error?: string | null;
  isRequired?: boolean;
};

export default function FilterTabs({
  label,
  tabs,
  selectedTab,
  onSelect,
  error,
  isRequired = false,
  ...props
}: TFilterTabProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          className="block mb-1 ms-4 text-sm font-semibold text-gray-700"
          htmlFor=""
        >
          {label} {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative w-full">
        <select
          className={`appearance-none border ${error ? "border-red-500" : "border-gray-300"} rounded-full px-4 py-3 pr-10 text-base w-full
            focus:outline-none focus:ring-2 ${error ? "focus:ring-red-500" : "focus:ring-gray-500"} focus:border-transparent
            bg-white hover:bg-gray-50 cursor-pointer`}
          value={selectedTab}
          onChange={(e) => onSelect(e.target.value)}
          {...props}
        >
          {selectedTab === "" && (
            <option value="" disabled className="text-gray-400">
              Select...
            </option>
          )}
          {tabs.map((tab) => {
            if (tab.label === Role.SuperAdmin) return null;
            return (
              <option key={tab.value} value={tab.value}>
                {tab.label}
              </option>
            );
          })}
        </select>
        <svg
          className="pointer-events-none absolute right-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
      {error && <p className="text-red-500 text-sm mt-1 ms-4">{error}</p>}
    </div>
  );
}
