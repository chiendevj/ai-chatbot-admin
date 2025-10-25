import { useQuery } from "@tanstack/react-query";
import {
  getAllPermissions,
  getPermissionByRole,
} from "../../api/permission-api";

export const usePermissions = () => {
  return useQuery({
    queryKey: ["permissions"],
    queryFn: () => getAllPermissions(),
  });
};

export const usePermissionsByRole = (role_id: string) => {
  return useQuery({
    queryKey: ["permissions", role_id],
    queryFn: () => getPermissionByRole(role_id),
    enabled: !!role_id,
    refetchOnMount: "always",
    refetchOnReconnect: true,
  });
};
