type SkeletonTableRowsProps = {
  rows?: number;
  cols?: number;
};

export default function SkeletonTableRows({
  rows = 5,
  cols = 6,
}: SkeletonTableRowsProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="border-b border-gray-200">
          {Array.from({ length: cols }).map((_, colIndex) => (
            <td key={colIndex} className="p-2 text-center">
              {colIndex === cols - 1 ? (
                <div className="flex justify-end space-x-2">
                  <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse" />
                  <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse" />
                </div>
              ) : (
                <div
                  className={`
                    bg-gray-200 rounded animate-pulse justify-start
                    ${colIndex === 0 ? "h-4 w-40" : ""}
                    ${colIndex === 1 ? "h-4 w-12" : ""}
                    ${colIndex === 2 ? "h-5 w-20 rounded-full" : ""}
                    ${colIndex === 3 ? "h-4 w-24" : ""}
                    ${colIndex === 4 ? "h-4 w-20" : ""}
                  `}
                />
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
