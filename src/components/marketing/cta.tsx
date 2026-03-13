import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IconArrowRight } from "@tabler/icons-react";

export function CTA() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl rounded-2xl bg-primary px-8 py-16 text-center text-primary-foreground">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to get started?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
          Start building your app today. Free to get started, scale when you are
          ready.
        </p>
        <div className="mt-8">
          <Button
            asChild
            size="lg"
            variant="secondary"
          >
            <Link to="/signup">
              Create your account
              <IconArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
