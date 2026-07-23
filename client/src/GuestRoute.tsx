import { Navigate } from "react-router-dom";
import { useAuth } from "./auth";
import type { ReactNode } from "react";
import LoadingScreen from "./components/LoadingScreen";

// If the user is already logged in, send them to the dashboard
function GuestRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen message="Checking your session..." />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default GuestRoute;
