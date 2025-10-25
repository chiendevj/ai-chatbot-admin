import { useEffect, useState } from "react";
import {
  CardCustom,
  ModalCustom,
  TagPageCustom,
  PaginationCustom,
} from "../components/common";
import RoleTable from "../views/role/role-table";
import { usePagination } from "../hooks/pagination/use-pagination";
import {
  type TRole,
  type TPermission,
  type TRolePayload,
} from "../api/role-api";
import {
  useCreateRole,
  useDeleteRole,
  useRoles,
  useUpdateRole,
} from "../hooks/role/use-role";
import {
  usePermissions,
  usePermissionsByRole,
} from "../hooks/permission/use-permission";
import { useCan } from "../hooks/auth/use-can";
import { Permission } from "../constants/enum";
import RoleFilter from "../views/role/role-filter";
import { RoleModal } from "../views/role/role-modal";
import useDebounce from "../hooks/use-debounce";

const emptyRole: TRolePayload = {
  name: "",
  code: "",
  permissions: [],
};

export default function RolesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingRole, setEditingRole] = useState<TRole | null>(null);
  const [newRole, setNewRole] = useState<TRolePayload>(emptyRole);
  const [triggerValidation, setTriggerValidation] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);
  const { page, size, searchKey, keyword, handlePageChange } = usePagination(
    5,
    "search",
  );
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const debouncedSearch = useDebounce(searchValue, 500);
  const createRole = useCreateRole();
  const updateRole = useUpdateRole();
  const deleteRole = useDeleteRole();
  const { data: rolePermsData } = usePermissionsByRole(editingRole?.id || "");
  const { data: permData } = usePermissions();
  const permissions: Record<string, TPermission[]> = permData?.data ?? {};
  const { data, isLoading } = useRoles(page, size, debouncedSearch.trim());
  const { can } = useCan();

  useEffect(() => {
    document.title = "Roles - TCOM";
  }, []);
  const openForm = (role?: TRole) => {
    if (role) {
      setEditingRole(role);
      setNewRole({
        name: role.name,
        code: role.code,
        permissions: [],
      });
    } else {
      setEditingRole(null);
      setNewRole(emptyRole);
    }
    setShowForm(true);
  };

  useEffect(() => {
    if (rolePermsData && editingRole) {
      setNewRole((prev) => ({
        ...prev,
        permissions: rolePermsData.data.map((p: TPermission) => p.id),
      }));
    }
  }, [rolePermsData, editingRole]);

  const generateRoleCode = (name: string) =>
    name
      .trim()
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "_");

  const handleValidChange = (isValid: boolean) => {
    setFormIsValid(isValid);
  };
  const saveRole = async () => {
    setTriggerValidation(true);
    if (!newRole.name.trim()) return;
    const payload: TRolePayload = {
      name: newRole.name,
      code: generateRoleCode(newRole.name),
      permissions: newRole.permissions,
    };

    if (editingRole?.id) {
      updateRole.mutate(
        { roleId: editingRole.id, payload },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditingRole(null);
          },
        },
      );
    } else {
      createRole.mutate(payload, {
        onSuccess: () => {
          setShowForm(false);
          setEditingRole(null);
        },
      });
    }
    setTriggerValidation(false);
  };

  const handleDeleteRole = (id: string) => {
    deleteRole.mutate(id);
  };

  return (
    <div className="flex flex-col gap-6">
      <TagPageCustom title="Roles" />
      <CardCustom
        title="Roles Manager"
        actions={[
          ...(can(Permission.Role_Create)
            ? [{ label: "Add New Role", onClick: () => openForm() }]
            : []),
        ]}
      >
        <div className="mb-4">
          <RoleFilter
            onSearchChange={setSearchValue}
            searchValue={searchValue}
          />
        </div>
        <RoleTable
          isLoading={isLoading}
          roles={data?.data.data ?? []}
          onEdit={openForm}
          onDelete={handleDeleteRole}
        />
        <PaginationCustom
          page={page}
          size={size}
          total={data?.data.total ?? 0}
          onPageChange={(newPage) =>
            handlePageChange(newPage, size, debouncedSearch.trim())
          }
        />
      </CardCustom>

      <ModalCustom
        title={editingRole ? "Edit Role" : "Add A New Role"}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingRole(null);
              setTriggerValidation(false);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: () => saveRole(),
            variant: "outline",
            size: "sm",
            disabled: !formIsValid,
          },
        ]}
      >
        <RoleModal
          newRole={newRole}
          setNewRole={setNewRole}
          permissions={permissions}
          triggerValidation={triggerValidation}
          isEditing={editingRole !== null}
          onValidChange={handleValidChange}
        />
      </ModalCustom>
    </div>
  );
}
