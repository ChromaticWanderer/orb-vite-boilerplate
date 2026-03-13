import { UserButton } from "@clerk/clerk-react";
import { IconMenu2 } from "@tabler/icons-react";
import { Breadcrumbs } from "./breadcrumbs";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  onSidebarToggle: () => void;
}

export function Navbar({ onSidebarToggle }: NavbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          className="rounded-md p-2 text-muted-foreground hover:bg-accent lg:hidden"
          onClick={onSidebarToggle}
          aria-label="Toggle sidebar"
        >
          <IconMenu2 className="h-5 w-5" />
        </button>

        <div className="hidden md:block">
          <Breadcrumbs />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: "h-8 w-8",
            },
          }}
        />
      </div>
    </header>
  );
}
