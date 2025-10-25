import { useEffect, useState } from "react";
import { InputCustom } from "../../components/common";
import { validateValue } from "../../utils/validation";

type TSettingFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export default function SettingFilter({
  searchValue,
  onSearchChange,
}: TSettingFilterProps) {
  const [localSearch, setLocalSearch] = useState(searchValue);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    const err = validateValue(localSearch, "search", {
      minLength: 0,
      maxLength: 100,
    });
    setSearchError(err);
  }, [localSearch]);

  useEffect(() => {
    if (!searchError && localSearch.trim() !== "") {
      onSearchChange(localSearch.trim());
    }
    if (localSearch.trim() === "") {
      onSearchChange("");
    }
  }, [localSearch, searchError, onSearchChange]);
  return (
    <div className="flex gap-3 mb-4">
      <div className="w-[40%]">
        <InputCustom
          placeholder="Search by key..."
          variant="pill"
          type="search"
          sizes="sm"
          value={localSearch}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const val = e.target.value;
            const err = validateValue(val, "search", {
              minLength: 0,
              maxLength: 100,
            });
            if (err === null) {
              setLocalSearch(val);
            }
          }}
          error={searchError ?? undefined}
        />
      </div>
    </div>
  );
}
