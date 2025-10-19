// components/routes/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Check if user is logged in
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    // If not logged in, redirect to login
    return <Navigate to="/auth/login" replace />;
  }

  // If logged in, render the children
  return children;
};

export default ProtectedRoute;