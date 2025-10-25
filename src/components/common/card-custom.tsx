import type { TCard } from "../../constants/types";
import ButtonCustom from "./button-custom";

export default function CardCustom({
  title,
  actions,
  children,
  className,
}: TCard) {
  return (
    <div
      className={`
        bg-white text-gray-900 border border-gray-200
        rounded-xl p-4
        ${className}
      `}
    >
      {(title || actions) && (
        <div className="flex justify-between items-center mb-3">
          {title && <h2 className="font-semibold">{title}</h2>}
          {actions && actions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {actions.map((action, idx) => (
                <ButtonCustom
                  onClick={action.onClick}
                  label={action.label}
                  key={idx}
                  size="sm"
                  variant="outline"
                />
              ))}
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
