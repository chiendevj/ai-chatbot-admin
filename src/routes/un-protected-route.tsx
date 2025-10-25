import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/use-auth";
import URLS from "../constants/urls";

const UnProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return children;
  }
  return <Navigate to={URLS.HOME} />;
};

export default UnProtectedRoute;
