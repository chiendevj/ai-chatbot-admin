import React, { useState, useRef, useEffect } from "react";
import ButtonCustom from "./button-custom";
import Icons from "../../constants/icons";

type DropdownItem = {
  label: string;
  value: string;
  icon?: React.ReactNode;
};

type DropdownCustomProps = {
  label: string;
  items: DropdownItem[];
  onSelect: (value: string) => void;
  color?: "gray" | "green" | "red" | "blue" | "yellow";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  variant?: "default" | "pill" | "outline";
};

export default function DropdownCustom({
  label,
  items,
  onSelect,
  color = "gray",
  size = "md",
  disabled = false,
  variant = "default",
}: DropdownCustomProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <ButtonCustom
        label={label}
        onClick={() => setOpen(!open)}
        color={color}
        size={size}
        variant={variant}
        disabled={disabled}
        icon={<Icons.ChevronDownIcon />}
      />

      {open && (
        <div className="absolute mt-2 w-48 max-h-[200px] overflow-hidden overflow-y-auto rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
          <ul className="py-1">
            {items.map((item) => (
              <li key={item.value}>
                <button
                  onClick={() => {
                    onSelect(item.value);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  {item.icon && <span>{item.icon}</span>}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
