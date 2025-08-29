import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("custom_token");


  if (!token) {
    localStorage.setItem("unauthorized", "true");
  
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
