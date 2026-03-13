import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IconArrowRight } from "@tabler/icons-react";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center gap-8 px-4 py-24 text-center md:py-32">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Build something{" "}
          <span className="text-primary">amazing</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
          The fastest way to go from idea to production. Built with Vite, React,
          Convex, and everything you need to ship your SaaS.
        </p>
      </div>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link to="/signup">
            Get Started
            <IconArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/login">Sign In</Link>
        </Button>
      </div>
    </section>
  );
}
