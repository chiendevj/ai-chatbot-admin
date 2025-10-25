import { useEffect, useRef } from "react";
import type { TDropdown } from "../../constants/types";
import CheckboxCustom from "./checkbox-custom";

export default function DropdownCustom({
  label,
  variant = "default",
  dropdownButtonSize = "sm",
  checkboxSize = "sm",
  color = "white",
  rounded = "md",
  dropdownOpen = false,
  setDropdownOpen,
  checkboxItems,
  onCheckboxChange,
  selectedValues,
}: TDropdown) {
  const colorMap: Record<string, string> = {
    white: "text-gray-600 bg-white border border-gray-300",
  };

  const sizeMap: Record<string, string> = {
    sm: "text-sm px-3 py-2 w-25",
    md: "text-base px-5 py-2.5 w-30",
    lg: "text-lg px-7 py-3.5 w-35",
  };

  const checkboxSizeMap: Record<string, string> = {
    sm: "w-27",
    md: "w-30",
    lg: "w-45",
  };

  const roundedMap: Record<string, string> = {
    sm: "rounded-md",
    md: "rounded-lg",
    lg: "rounded-xl",
    full: "rounded-full",
  };

  const variants: Record<string, string> = {
    default: `${sizeMap[dropdownButtonSize]} ${colorMap[color]} ${roundedMap[rounded]}`,
  };

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className={`${variants[variant]} font-semibold flex items-center justify-between cursor-pointer ${dropdownOpen ? " focus:outline-none focus:ring-2 focus:border-transparent focus:ring-gray-500" : ""}`}
      >
        <span>{label}</span>
        <svg
          className="w-4 h-4 ml-2"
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
      </button>
      {dropdownOpen && (
        <div
          className={`${colorMap[color]} ${roundedMap[rounded]} ${checkboxSizeMap[checkboxSize]} absolute z-10 mt-1 shadow-lg cursor-pointer`}
        >
          <div className="p-2 max-h-60 overflow-y-auto">
            {checkboxItems?.map((checkboxItem) => {
              const isChecked = selectedValues.includes(checkboxItem.value);
              return (
                <CheckboxCustom
                  key={checkboxItem.value}
                  label={checkboxItem.label}
                  variant="success"
                  value={checkboxItem.value}
                  onChange={(e) =>
                    onCheckboxChange(checkboxItem.value, e.target.checked)
                  }
                  checked={isChecked}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
