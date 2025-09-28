import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  // Mientras se verifica la sesion, no renderiza nada
  if (loading) return null;

  if (user) {
    // si hay usuario, redirige al profile
    return <Navigate to="/profile" replace />;
  }
  // si hay usuario renderiza el componente hijo
  return children;
};

export default PublicRoute;
