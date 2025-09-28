import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  // Mientras se verifica la sesion, no renderiza nada
  if (loading) return null;

  if (!user) {
    // si no hay usuario, redirige al login
    return <Navigate to="/login" replace />;
  }
  // si hay usuario renderiza el componente hijo
  return children;
};

export default PrivateRoute;
