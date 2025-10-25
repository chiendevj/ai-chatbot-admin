import { useEffect, useState } from "react";
import type { TSettingPayload } from "../../api/setting-api";
import { InputCustom } from "../../components/common";
import TextareaCustom from "../../components/common/textarea-custom";
import SettingValueInput from "./setting-value-input";
import { validateValue } from "../../utils/validation";

type TSettingModalProps = {
  editingSetting:
    | (TSettingPayload & {
        key: string;
        type?: string;
      })
    | undefined;
  setEditingSetting: React.Dispatch<
    React.SetStateAction<
      | any
      | (TSettingPayload & {
          key: string;
          type?: string;
        })
      | undefined
    >
  >;
  handleInputValue: (value: string) => void;
  onValidChange?: (isValid: boolean) => void;
  triggerValidation: boolean;
};

export function SettingModal({
  editingSetting,
  setEditingSetting,
  handleInputValue,
  onValidChange,
  triggerValidation,
}: TSettingModalProps) {
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [description, setDescription] = useState(
    editingSetting?.description ? editingSetting?.description : "",
  );
  useEffect(() => {
    const formHasError = Boolean(descriptionError);
    const isValid = !formHasError;

    if (onValidChange) {
      onValidChange(isValid);
    }
  }, [description, descriptionError, onValidChange]);

  useEffect(() => {
    const err = validateValue(description, "description", {
      minLength: 0,
      maxLength: 500,
      required: false,
    });
    setDescriptionError(err);
    if (!err) {
      setEditingSetting({
        ...editingSetting,
        description: description.trim() !== "" ? description : "",
      });
    }
  }, [description, triggerValidation]);

  return (
    <div className="flex flex-col gap-6">
      <label htmlFor="key" className="block">
        <span className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1">
          Setting Key
        </span>
        <InputCustom
          id="key"
          type="text"
          sizes="sm"
          placeholder="Optional custom name (no spaces)"
          value={editingSetting?.key}
          readOnly
          className="w-full px-4 py-2 rounded-full border border-gray-300 
            bg-white text-sm text-gray-900 
            placeholder-gray-400 dark:placeholder-gray-500
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            outline-none transition-all shadow-sm"
        />
      </label>

      <div className="block">
        <span className="block text-base font-medium text-gray-700 mb-1">
          Setting Value
        </span>
        <SettingValueInput
          value={editingSetting?.value}
          type={editingSetting?.type as "string" | "boolean" | "number"}
          onChange={handleInputValue}
        />
      </div>
      <label htmlFor="desc" className="block">
        <span className="block text-base font-medium text-gray-700 mb-1">
          Description
        </span>
        <TextareaCustom
          id="desc"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={descriptionError ?? undefined}
          rows={5}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 
                bg-white text-sm text-gray-900
                placeholder-gray-400
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                outline-none transition-all shadow-sm resize-y"
        />
      </label>
    </div>
  );
}
