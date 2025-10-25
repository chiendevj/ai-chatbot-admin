export type TStatCardProps = {
  variant: "simple" | "compact";
  title: string;
  value: string | number;
  subtitle?: string;
  badge?: string;
  badgeType?: "positive" | "negative";
};

export default function AnalistCard({
  variant,
  title,
  value,
  badge,
  badgeType,
}: TStatCardProps) {
  if (variant === "simple") {
    return (
      <div
        className={`
    flex flex-col rounded-xl border border-gray-200 p-4 bg-white shadow-sm
    ${variant === "simple" ? "h-full" : ""}
    flex-1 min-w-[200px]
  `}
      >
        <p className="text-lg font-semibold ">{title}</p>
        <h3 className="text-sm text-gray-600">{value}</h3>
        {badge && (
          <div className="inline-block px-3 py-1 mt-2 text-sm font-medium text-indigo-600 border border-indigo-400 rounded-lg bg-indigo-50 text-center">
            {badge}
          </div>
        )}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm
             flex-1 min-w-[200px] h-full"
      >
        <p className="text-gray-400 text-sm">{title}</p>
        <div className="flex items-center justify-between mt-1">
          <p className="text-xl font-bold">{value}</p>
          {badge && (
            <div
              className={`px-3 py-1 rounded-lg border text-sm font-medium
                ${
                  badgeType === "positive"
                    ? "text-green-600 border-green-500 bg-green-50"
                    : badgeType === "negative"
                      ? "text-red-600 border-red-500 bg-red-50"
                      : "text-gray-600 border-gray-400 bg-gray-50"
                }`}
            >
              {badge}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
