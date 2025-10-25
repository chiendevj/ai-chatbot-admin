import type { TButton } from "../../constants/types";

export default function ButtonCustom({
  label,
  onClick,
  variant = "default",
  icon,
  disabled = false,
  color = "gray",
  size = "md",
}: TButton) {
  const baseStyle =
    "inline-flex items-center justify-center transition-colors duration-200 cursor-pointer border disabled:opacity-50 disabled:cursor-not-allowed";

  const colorMap: Record<string, string> = {
    gray: "font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-200",
    green: "font-medium text-green-600 hover:text-white hover:bg-green-500",
    red: "font-medium text-red-600 hover:text-white hover:bg-red-500",
    blue: "font-medium text-blue-600 hover:text-white hover:bg-blue-500",
    yellow: "font-medium text-yellow-600 hover:text-black hover:bg-yellow-400",
    black: "text-white text-sm font-light bg-black hover:bg-gray-800",
  };

  const sizeMap: Record<string, string> = {
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-5 py-2.5",
    lg: "text-lg px-7 py-3.5",
  };

  const circleSizeMap: Record<string, string> = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const iconSizeMap: Record<string, string> = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const variants: Record<string, string> = {
    default: `${sizeMap[size]} ${colorMap[color]} bg-gray-100 border rounded-md`,
    pill: `w-full ${sizeMap[size]} ${colorMap[color]} rounded-full`,
    circle: `${circleSizeMap[size]} ${colorMap[color]} rounded-full`,
    outline: `${sizeMap[size]} ${colorMap[color]} rounded-md min-w-20 border`,
    icon: `${iconSizeMap[size]} ${colorMap[color]} rounded-full bg-transparent border-none`,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
      disabled={disabled}
    >
      {icon && <span className="flex items-center justify-center">{icon}</span>}
      {label}
    </button>
  );
}
