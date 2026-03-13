import { useAuth } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import { PageSkeleton } from "./loading-skeleton";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Clerk auth guard component.
 * Redirects to /login if the user is not signed in.
 * Shows a loading skeleton while auth state is being determined.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center p-8">
        <PageSkeleton />
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
