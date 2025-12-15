import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  switch (user?.role) {
    case "PARTICIPANT":
      return <Navigate to="/participant" replace />;
    case "ORGANIZER":
      return <Navigate to="/organizer" replace />;
    case "VALIDATOR":
      return <Navigate to="/validator" replace />;
    case "ADMIN":
      return <Navigate to="/admin" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default Home;
