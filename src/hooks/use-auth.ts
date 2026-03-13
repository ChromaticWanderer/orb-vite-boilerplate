import { useAuth as useClerkAuth, useUser } from "@clerk/clerk-react";

/**
 * Auth hook wrapper that combines Clerk's useAuth and useUser.
 * Provides a simpler interface for common auth operations.
 */
export function useAuth() {
  const { isLoaded, isSignedIn, userId, signOut } = useClerkAuth();
  const { user } = useUser();

  return {
    isLoaded,
    isSignedIn: isSignedIn ?? false,
    userId,
    user: user
      ? {
          id: user.id,
          email: user.primaryEmailAddress?.emailAddress ?? "",
          firstName: user.firstName,
          lastName: user.lastName,
          imageUrl: user.imageUrl,
          fullName: user.fullName,
        }
      : null,
    signOut,
  };
}
