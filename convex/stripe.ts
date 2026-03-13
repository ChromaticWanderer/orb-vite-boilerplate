import { httpAction } from "./_generated/server";

/**
 * Stripe webhook handler — receives events from Stripe and updates
 * subscriptions in the Convex database.
 *
 * Configure your Stripe webhook to point to:
 *   https://YOUR_CONVEX_URL/webhooks/stripe
 *
 * Required Convex environment variables:
 *   STRIPE_WEBHOOK_SECRET — Stripe webhook signing secret
 */
export const handleWebhook = httpAction(async (ctx, request) => {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  const body = await request.text();

  // In production, verify the webhook signature using Stripe's library.
  // Since Convex actions don't have native Node.js crypto, you may need
  // to use a Convex action with "use node" for signature verification,
  // or verify via a lightweight HMAC approach.
  //
  // For now, we parse the event directly. In production, add verification.
  let event: {
    type: string;
    data: {
      object: Record<string, unknown>;
    };
  };

  try {
    event = JSON.parse(body);
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const userId = session.client_reference_id as string;
      const subscriptionId = session.subscription as string;
      const customerId = session.customer as string;

      if (userId && subscriptionId) {
        // Update user with Stripe customer ID
        await ctx.runMutation(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          "users:updateSubscription" as any,
          {
            clerkId: userId,
            subscriptionId,
            subscriptionStatus: "active",
            stripeCustomerId: customerId,
          }
        );
      }
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object;
      const stripeSubscriptionId = subscription.id as string;
      const status = subscription.status as string;
      const currentPeriodEnd = subscription.current_period_end as number;

      await ctx.runMutation(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        "subscriptions:updateSubscription" as any,
        {
          stripeSubscriptionId,
          status,
          currentPeriodEnd: currentPeriodEnd * 1000, // Convert to milliseconds
        }
      );
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const stripeSubscriptionId = subscription.id as string;

      await ctx.runMutation(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        "subscriptions:cancelSubscription" as any,
        {
          stripeSubscriptionId,
        }
      );
      break;
    }

    case "invoice.payment_succeeded": {
      // Optionally log successful payments
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription as string;

      if (subscriptionId) {
        await ctx.runMutation(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          "audit:logEvent" as any,
          {
            action: "payment_succeeded",
            entityType: "subscription",
            entityId: subscriptionId,
            userId: (invoice.customer as string) || "system",
          }
        );
      }
      break;
    }
  }

  return new Response("OK", { status: 200 });
});
