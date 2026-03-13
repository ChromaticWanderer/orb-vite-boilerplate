import { Outlet } from "react-router-dom";

/**
 * Root layout for public pages (landing, login, signup).
 * No sidebar or authenticated navigation.
 */
export function RootLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  );
}
