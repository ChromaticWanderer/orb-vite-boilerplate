import {
  IconBolt,
  IconShieldCheck,
  IconCloud,
  IconDeviceMobile,
  IconChartBar,
  IconCreditCard,
} from "@tabler/icons-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: IconBolt,
    title: "Real-time Data",
    description:
      "Powered by Convex for instant updates across all connected clients.",
  },
  {
    icon: IconShieldCheck,
    title: "Authentication",
    description:
      "Clerk handles sign-up, sign-in, and user management out of the box.",
  },
  {
    icon: IconCreditCard,
    title: "Payments",
    description:
      "Stripe integration with subscriptions, checkout, and webhook handling.",
  },
  {
    icon: IconCloud,
    title: "Serverless Backend",
    description:
      "No servers to manage. Convex functions handle all your backend logic.",
  },
  {
    icon: IconDeviceMobile,
    title: "Responsive Design",
    description:
      "Tailwind CSS and shadcn/ui components that look great on any device.",
  },
  {
    icon: IconChartBar,
    title: "Analytics Ready",
    description:
      "Audit logging and data tables for tracking and reporting.",
  },
];

export function Features() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete stack for building modern SaaS applications.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
