import { useEffect, useState } from "react";
import type { TPermission, TRolePayload } from "../../api/role-api";
import { InputCustom } from "../../components/common";
import PermissionTable from "../permission/permission-table";
import { validateValue } from "../../utils/validation";

type TRoleModalProps = {
  newRole: TRolePayload;
  setNewRole: React.Dispatch<React.SetStateAction<TRolePayload>>;
  triggerValidation?: boolean;
  permissions: Record<string, TPermission[]>;
  onValidChange?: (isValid: boolean) => void;
  isEditing?: boolean;
};
export function RoleModal({
  newRole,
  setNewRole,
  triggerValidation,
  permissions,
  onValidChange,
  isEditing,
}: TRoleModalProps) {
  const [roleName, setRoleName] = useState(newRole.name ? newRole.name : "");
  const [roleNameError, setRoleNameError] = useState<string | null>(null);

  const [roleNameTouched, setRoleNameTouched] = useState(false);

  useEffect(() => {
    const formHasError = Boolean(roleNameError);
    const isValid = !formHasError;

    if (onValidChange) {
      onValidChange(isValid);
    }
  }, [roleNameError, onValidChange]);

  useEffect(() => {
    const needRequired = !isEditing && (triggerValidation || roleNameTouched);
    const err = validateValue(roleName, "text", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setRoleNameError(err);
    if (!err) {
      setNewRole({ ...newRole, name: roleName.trim() !== "" ? roleName : "" });
    }
  }, [roleName, triggerValidation, roleNameTouched, isEditing]);

  return (
    <div className="flex flex-col gap-3">
      <InputCustom
        type="text"
        labelOut="Role name"
        placeholder="Role name"
        value={roleName}
        onChange={(e) => setRoleName(e.target.value)}
        onBlur={() => setRoleNameTouched(true)}
        error={roleNameError ?? undefined}
        isRequire={true}
      />
      <PermissionTable
        permissions={permissions}
        newRole={newRole}
        setNewRole={setNewRole}
      />
    </div>
  );
}
