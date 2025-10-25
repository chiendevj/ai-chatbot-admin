import ButtonCustom from "./button-custom";

type TPaginationProps = {
  page: number;
  size: number;
  total: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  page,
  size,
  total,
  onPageChange,
}: TPaginationProps) {
  const start = (page - 1) * size + 1;
  const end = Math.min(page * size, total);
  const totalPages = Math.ceil(total / size);

  return (
    <div className="flex justify-between items-center mt-3 text-sm text-gray-500 ">
      <span>
        Show {start} – {end} / {total}
      </span>
      <div className="space-x-2">
        <ButtonCustom
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          label="Prev"
          variant="outline"
          size="sm"
        />
        <ButtonCustom
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          label="Next"
          variant="outline"
          size="sm"
        />
      </div>
    </div>
  );
}
