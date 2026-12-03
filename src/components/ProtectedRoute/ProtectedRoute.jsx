import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Esperamos a saber si hay usuario autenticado antes de redirigir
  if (loading) return <p className="loading-state">Cargando...</p>;

  if (!user) return <Navigate to="/admin/login" replace />;

  return children;
};
