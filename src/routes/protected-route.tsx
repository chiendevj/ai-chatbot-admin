import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/use-auth";
import URLS from "../constants/urls";
import { usePermissionsByRole } from "../hooks/permission/use-permission";
import { Role } from "../constants/enum";
import Forbidden from "../pages/forbidden";
import type { TPermission } from "../api/role-api";
const endTypeView = "_GET";
type ProtectedRouteProps = {
  children: React.ReactNode;
  permissionsRequired?: string[];
};

const ProtectedRoute = ({
  children,
  permissionsRequired = [],
}: ProtectedRouteProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate(URLS.LOGIN, { replace: true });
  }
  if (!user) {
    return <Navigate to={URLS.LOGIN} replace />;
  }

  if (user.roleName === Role.User) {
    handleLogout();
    return <Navigate to={URLS.LOGIN} replace />;
  }
  if (user.roleName === Role.SuperAdmin) {
    return children;
  }
  const { data: permissionsData, isLoading } = usePermissionsByRole(
    user?.roleId,
  );
  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }
  if (permissionsRequired.length > 0) {
    const userCodes = (permissionsData?.data ?? []).map(
      (p: TPermission) => p.code,
    );
    const requiredView = permissionsRequired.find((p) =>
      p.endsWith(endTypeView),
    );
    if (requiredView && !userCodes.includes(requiredView)) {
      return <Forbidden />;
    }
    const hasAllPerms = permissionsRequired.some((p) => userCodes.includes(p));
    if (!hasAllPerms) {
      return <Forbidden />;
    }
  }
  return children;
};

export default ProtectedRoute;
