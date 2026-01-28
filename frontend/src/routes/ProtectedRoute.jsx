import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * role = ["admin"] atau ["siswa"]
 */
export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/" />;
  if (role && !role.includes(user.role)) return <Navigate to="/" />;

  return children;
}
