import { useEffect, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import CardCustom from "../components/common/card-custom";
import UserTable from "../views/user/user-table";
import UserFilter from "../views/user/user-filter";
import {
  useCreateUser,
  useDeleteUser,
  useUsers,
  useUpdateUser,
  useBlockUser,
} from "../hooks/user/use-user";
import { usePagination } from "../hooks/pagination/use-pagination";
import { Permission } from "../constants/enum";
import { useCan } from "../hooks/auth/use-can";
import Pagination from "../components/common/pagination";
import { type TUserPayload, type TUser } from "../api/user-api";
import { ModalCustom } from "../components/common";
import { getRolesWithoutPagination, type TRole } from "../api/role-api";
import { UserModal } from "../views/user/user-modal";
import useDebounce from "../hooks/use-debounce";

const emptyUser: TUserPayload = {
  email: "",
  fullname: "",
  password: "",
  roleId: "",
  userId: "",
};

export default function UserPage() {
  const [editingUser, setEditingUser] = useState<TUser | null>(null);
  const [formIsValid, setFormIsValid] = useState(false);
  const [newUser, setNewUser] = useState<TUserPayload>(emptyUser);
  const [roles, setRoles] = useState<TRole[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [triggerValidation, setTriggerValidation] = useState(false);
  const {
    page,
    size,
    searchKey,
    keyword,
    handlePageChange,
    status: initialStatuses,
    role: initialRoles,
  } = usePagination(10, "search");
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
    initialStatuses ?? [],
  );
  const [selectedRoles, setSelectedRoles] = useState<string[]>(
    initialRoles ?? [],
  );
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const debouncedSearch = useDebounce(searchValue, 500);
  const { data, isLoading } = useUsers(
    page,
    size,
    debouncedSearch.trim(),
    selectedStatuses.join(","),
    selectedRoles.join(","),
  );
  const createUser = useCreateUser();
  const updateUser = useUpdateUser(
    page,
    size,
    debouncedSearch.trim(),
    selectedStatuses.join(","),
    selectedRoles.join(","),
  );
  const deleteUser = useDeleteUser();
  const { blockUser, unblockUser } = useBlockUser();
  const { can } = useCan();

  useEffect(() => {
    document.title = "Users - TCOM";
  }, []);
  useEffect(() => {
    handlePageChange(
      1,
      size,
      debouncedSearch.trim(),
      selectedStatuses,
      selectedRoles,
    );
  }, [debouncedSearch, size, selectedStatuses, selectedRoles]);

  useEffect(() => {
    const fetchRoles = async () => {
      const res = await getRolesWithoutPagination();
      setRoles(res.data);
    };
    fetchRoles();
  }, []);

  const openForm = (user?: TUser) => {
    if (user) {
      setEditingUser(user);
      setNewUser({
        email: user.email,
        fullname: user.fullname,
        password: user.password,
        roleId: user.role.id,
        userId: user.id,
      });
    } else {
      setEditingUser(null);
      setNewUser(emptyUser);
    }
    setShowForm(true);
  };

  const handleValidChange = (isValid: boolean) => {
    setFormIsValid(isValid);
  };

  const handleSaveUser = async () => {
    setTriggerValidation(true);

    if (
      !editingUser &&
      (!newUser.email ||
        !newUser.fullname ||
        !newUser.password ||
        !newUser.roleId)
    ) {
      return;
    }

    const payload: TUserPayload = {
      email: newUser.email,
      fullname: newUser.fullname,
      roleId: newUser.roleId,
      ...(editingUser ? { userId: editingUser.id } : {}),
      ...(newUser.password?.trim() ? { password: newUser.password } : {}),
    };

    if (editingUser?.id) {
      updateUser.mutate({ payload }, { onSuccess: () => setShowForm(false) });
    } else {
      createUser.mutate(payload, {
        onSuccess: () => setShowForm(false),
      });
    }
    setTriggerValidation(false);
  };

  const onDelete = (id: string) => {
    deleteUser.mutate(id);
  };

  const onBlock = (user: TUser) => {
    if (user.status === 1) {
      blockUser(user.id);
    } else {
      unblockUser(user.id);
    }
  };

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="Users" />

        <div className="flex-1 pt-6">
          <CardCustom
            title="Users Manager"
            className="col-span-8 flex flex-col h-full"
            actions={[
              ...(can(Permission.User_Create)
                ? [{ label: "Add A New User", onClick: () => openForm() }]
                : []),
            ]}
          >
            <UserFilter
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              selectedStatuses={selectedStatuses}
              setSelectedStatuses={setSelectedStatuses}
              selectedRoles={selectedRoles}
              setSelectedRoles={setSelectedRoles}
              roles={roles}
            />
            <UserTable
              isLoading={isLoading}
              users={data?.data.data ?? []}
              onBlock={onBlock}
              onEdit={openForm}
              onDelete={onDelete}
            />
            <Pagination
              page={page}
              total={data?.data.total ?? 0}
              size={size}
              onPageChange={(newPage) =>
                handlePageChange(
                  newPage,
                  size,
                  debouncedSearch.trim(),
                  selectedStatuses,
                  selectedRoles,
                )
              }
            />
          </CardCustom>
        </div>
      </div>
      <ModalCustom
        title={editingUser ? "Edit User" : "Add A New User"}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingUser(null);
              setTriggerValidation(false);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: () => {
              handleSaveUser();
            },
            variant: "outline",
            size: "sm",
            disabled: !formIsValid,
          },
        ]}
      >
        <UserModal
          isEditing={editingUser !== null}
          newUser={newUser}
          setNewUser={setNewUser}
          roles={roles}
          triggerValidation={triggerValidation}
          onValidChange={handleValidChange}
        />
      </ModalCustom>
    </>
  );
}
