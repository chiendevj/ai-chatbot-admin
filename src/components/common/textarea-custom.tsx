import React from "react";
import type { ITextAreaProps } from "../../constants/interfaces";
import { validateValue, type InputType } from "../../utils/validation";

const TextareaCustom: React.FC<ITextAreaProps & { type?: string }> = ({
  labelOut,
  labelIn,
  error,
  className = "",
  sizes = "md",
  bgColor = "white",
  type = "text",
  variant = "outline",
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
  };

  const [internalError, setInternalError] = React.useState<string | null>(null);

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    if (props.onBlur) props.onBlur(e);
    const valError = validateValue(e.target.value, type as InputType, {
      minLength: 0,
      maxLength: 500,
    });
    setInternalError(valError);
  };

  return (
    <div className="flex flex-col gap-1">
      {labelOut && (
        <label className="block ms-4 mb-1 text-sm font-semibold text-gray-700">
          {labelOut}
        </label>
      )}
      <div className="relative w-full">
        <textarea
          {...props}
          onBlur={handleBlur}
          className={`peer w-full border border-gray-300 rounded-full          
            focus:outline-none focus:ring-2 focus:border-transparent focus:ring-gray-500
            ${variants[variant]} ${className} ${error || internalError ? "border-red-500" : ""}`}
          placeholder={props.placeholder || " "}
        />
        {labelIn && (
          <label
            className={`
                    absolute left-4 text-gray-300 pointer-events-none
                    transition-all duration-200 ease-in-out
                    transform
                    top-1/2 -translate-y-1/2 text-base
                    peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-gray-500
                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500
                    ${bgColor === "transparent" ? "px-0" : "px-1"}
                    ${bgClasses[bgColor]}
                    `}
          >
            {labelIn}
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

export default TextareaCustom;
