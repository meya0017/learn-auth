import { Navigate } from "react-router-dom";
import { useAuth } from "./auth";
import type { ReactNode } from "react";
import LoadingScreen from "./components/LoadingScreen";

// Wraps pages that only logged-in users should see
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen message="Loading your account..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
