import { useAuth } from "./use-auth";
import { usePermissionsByRole } from "../permission/use-permission";
import type { TPermission } from "../../api/role-api";
import { Role } from "../../constants/enum";

export function useCan() {
  const { user } = useAuth();

  if (user?.roleName === Role.SuperAdmin) {
    return {
      can: () => true,
      userPermissions: [],
    };
  }

  const { data: permissionsData } = usePermissionsByRole(user?.roleId);
  const userCodes = (permissionsData?.data ?? []).map(
    (p: TPermission) => p.code,
  );

  const can = (code: string) => {
    return userCodes.includes(code);
  };

  return { can, userPermissions: userCodes };
}
