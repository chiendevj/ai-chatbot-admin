import type { TRole } from "../../api/role-api";
import { InputCustom } from "../../components/common";
import DropdownCustom from "../../components/common/dropdown-custom";
import type { TCheckboxItem } from "../../constants/types";
import USER_STATUS from "../../constants/user-status";
import { validateValue } from "../../utils/validation";
import { useState, useEffect } from "react";

type TUserFilterProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedStatuses: string[];
  setSelectedStatuses: React.Dispatch<React.SetStateAction<string[]>>;
  selectedRoles: string[];
  setSelectedRoles: React.Dispatch<React.SetStateAction<string[]>>;
  roles: TRole[];
};

export default function UserFilter({
  searchValue,
  onSearchChange,
  setSelectedStatuses,
  selectedStatuses,
  selectedRoles,
  setSelectedRoles,
  roles,
}: TUserFilterProps) {
  const [localSearch, setLocalSearch] = useState(searchValue);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [rolesDropdownOpen, setRolesDropdownOpen] = useState(false);
  const STATUS_LABEL = "STATUS";
  const ROLES_LABEL = "ROLES";

  const statusCheckboxItems: TCheckboxItem[] = [
    { label: "Active", value: USER_STATUS.ACTIVE.toString() },
    { label: "Block", value: USER_STATUS.BLOCK.toString() },
  ];

  const roleCheckboxItems: TCheckboxItem[] = roles.map((role) => ({
    label: role.name,
    value: role.code,
  }));

  const handleRoleCheckboxChange = (roleValue: string, checked: boolean) => {
    if (checked) {
      if (!selectedRoles.includes(roleValue)) {
        setSelectedRoles((prev) => [...prev, roleValue]);
      }
    } else {
      setSelectedRoles((prev) => prev.filter((role) => role !== roleValue));
    }
  };

  const handleStatusCheckboxChange = (
    statusValue: string,
    checked: boolean,
  ) => {
    if (checked) {
      if (!selectedStatuses.includes(statusValue)) {
        setSelectedStatuses((prev) => [...prev, statusValue]);
      }
    } else {
      setSelectedStatuses((prev) =>
        prev.filter((status) => status !== statusValue),
      );
    }
  };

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
          placeholder="Search users by name or email..."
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

      <DropdownCustom
        label={STATUS_LABEL}
        checkboxItems={statusCheckboxItems}
        dropdownButtonSize="sm"
        checkboxSize="sm"
        dropdownOpen={statusDropdownOpen}
        setDropdownOpen={setStatusDropdownOpen}
        onCheckboxChange={handleStatusCheckboxChange}
        selectedValues={selectedStatuses}
      />

      <DropdownCustom
        label={ROLES_LABEL}
        checkboxItems={roleCheckboxItems}
        dropdownButtonSize="sm"
        checkboxSize="lg"
        dropdownOpen={rolesDropdownOpen}
        setDropdownOpen={setRolesDropdownOpen}
        onCheckboxChange={handleRoleCheckboxChange}
        selectedValues={selectedRoles}
      />
    </div>
  );
}
