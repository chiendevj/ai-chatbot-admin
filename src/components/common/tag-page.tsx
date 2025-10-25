import type { TTagPage } from "../../constants/types";
import Icons from "../../constants/icons";

type TTagPageCustomProps = TTagPage & {
  onBack?: () => void;
};

export default function TagPageCustom({ title, onBack }: TTagPageCustomProps) {
  return (
    <div className="flex justify-between items-center pb-6 border-b border-gray-300">
      <div className="flex flex-col gap-1">
        {onBack && (
          <button
            onClick={onBack}
            className="text-sm text-blue-600 hover:underline flex items-center gap-1 w-fit cursor-pointer"
          >
            <Icons.IoArrowBackOutline className="w-4 h-4" />
            Back
          </button>
        )}
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        </div>
      </div>
    </div>
  );
}
