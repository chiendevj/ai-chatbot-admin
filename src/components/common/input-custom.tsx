import React from "react";
import type { IInputProps } from "../../constants/interfaces";
import Icons from "../../constants/icons";
import { validateValue, type InputType } from "../../utils/validation";

const InputCustom: React.FC<IInputProps & { type?: string }> = ({
  labelOut,
  labelIn,
  error,
  className = "",
  sizes = "md",
  bgColor = "white",
  type = "text",
  variant = "pill",
  isRequire = false,
  ...props
}) => {
  const sizeClasses: Record<string, string> = {
    xs: "px-2 pt-3 pb-1 text-xs",
    sm: "px-3 pt-2 pb-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-5 pt-6 pb-3 text-lg",
  };

  const bgClasses: Record<string, string> = {
    white: "bg-white ",
    gray: "bg-gray-100 ",
    blue: "bg-blue-50 ",
    transparent: "bg-transparent",
  };

  const variants: Record<string, string> = {
    pill: `w-full ${sizeClasses[sizes]} ${bgClasses[bgColor]} rounded-full`,
    outline: `${sizeClasses[sizes]} ${bgClasses[bgColor]} rounded-md min-w-20 border`,
    none: ``,
  };

  const [internalError, setInternalError] = React.useState<string | null>(null);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (props.onBlur) props.onBlur(e);
    const valError = validateValue(e.target.value, type as InputType, {
      minLength: 0,
    });
    setInternalError(valError);
  };

  return (
    <div className="flex flex-col gap-1">
      {labelOut && (
        <label className="block ms-4 mb-1 text-sm font-semibold text-gray-700">
          {labelOut} {isRequire && <span className="text-red-500 ">*</span>}
        </label>
      )}
      <div className="relative w-full">
        <input
          {...props}
          type={type === "password" && showPassword ? "text" : type}
          onBlur={handleBlur}
          className={`peer w-full border border-gray-300 rounded-full          
            focus:outline-none focus:ring-2 focus:border-transparent focus:ring-gray-500
            ${variants[variant]} ${className} ${error || internalError ? "border-red-500" : ""} ${type === "password" ? "pr-12" : "pr-4"}`}
          placeholder={props.placeholder || " "}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute right-2 ${
              error || internalError ? "top-6" : "top-1/2"
            } -translate-y-1/2 p-2 text-gray-500 focus:outline-none cursor-pointer hover:bg-gray-200 rounded-full`}
          >
            {showPassword ? (
              <Icons.EyeSlashIcon className="h-5 w-5" />
            ) : (
              <Icons.EyeIcon className="h-5 w-5" />
            )}
          </button>
        )}

        {labelIn && (
          <label
            className={`
              absolute left-4 text-gray-300 pointer-events-none
              transition-all duration-200 ease-in-out
              transform
              ${error ? "top-1/3" : " top-1/2"} -translate-y-1/2 text-base
              peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-gray-500
              peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500
              ${bgColor === "transparent" ? "px-0" : "px-1"}
              ${bgClasses[bgColor]}
            `}
          >
            {labelIn} {isRequire && <span className="text-red-500">*</span>}
          </label>
        )}
        {(error || internalError) && (
          <p className="mt-1 ms-4 text-sm text-red-500 transition-all duration-1000 ease-in-out opacity-100 transform translate-y-0">
            {error || internalError}
          </p>
        )}
      </div>
    </div>
  );
};

export default InputCustom;
