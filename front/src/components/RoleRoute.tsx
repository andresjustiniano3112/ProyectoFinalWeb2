import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

interface Props {
  allowedRoles: string[];
  children: JSX.Element;
}

const RoleRoute = ({ allowedRoles, children }: Props) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="text-center mt-5">Verificando permisos...</p>;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleRoute;
