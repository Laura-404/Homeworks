import { useAuth } from "../../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }: any) {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" />;

  return children;
}