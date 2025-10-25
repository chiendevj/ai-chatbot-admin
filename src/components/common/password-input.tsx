import { useState } from "react";
import Icons from "../../constants/icons";

type TPasswordInputProps = {
  label?: string;
  value: string;
  onChange: (val: string) => void;
};

export default function PasswordInput({
  label,
  value,
  onChange,
}: TPasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="my-4">
      <div className="flex flex-col">
        {label && (
          <label className="mb-2 font-medium" htmlFor="password">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-200 rounded-md py-2 px-3 pr-10 w-full"
          />
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <Icons.FiEye className="w-5 h-5" />
            ) : (
              <Icons.FiEyeOff className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
