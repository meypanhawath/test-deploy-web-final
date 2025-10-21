// /src/routes/ProtectedRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      
      console.log('🛡️ ProtectedRoute check:', { token: !!token, user: !!user });
      
      // If no token but we have a refresh token, wait a bit for auto-refresh
      if (!token && localStorage.getItem("refreshToken") && retryCount < 3) {
        console.log('🛡️ No token but refresh token exists, waiting...');
        setTimeout(() => {
          setRetryCount(prev => prev + 1);
        }, 1000);
        return;
      }
      
      setIsAuthenticated(!!token && !!user);
    };

    checkAuth();
  }, [retryCount]);

  // Show loading while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">
            {retryCount > 0 ? "Attempting auto-login..." : "Checking authentication..."}
          </p>
        </div>
      </div>
    );
  }

  // Redirect if not authenticated
  if (!isAuthenticated) {
    console.log('🛡️ Not authenticated, redirecting to login');
    return <Navigate to="/auth/login" replace />;
  }

  // Render children if authenticated
  return children;
};

export default ProtectedRoute;