import { Link } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { CTA } from "@/components/marketing/cta";

export default function IndexPage() {
  const { isSignedIn } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="flex items-center justify-between border-b px-4 py-4 md:px-8">
        <h1 className="text-xl font-bold">App Name</h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isSignedIn ? (
            <Button asChild>
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link to="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Content */}
      <Hero />
      <Features />
      <CTA />

      {/* Footer */}
      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        <p>Built with Vite + React + Convex + Clerk</p>
      </footer>
    </div>
  );
}
