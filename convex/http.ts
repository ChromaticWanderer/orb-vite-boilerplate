import { httpRouter } from "convex/server";
import { handleWebhook as stripeWebhook } from "./stripe";
import { handleClerkWebhook } from "./clerkWebhook";

const http = httpRouter();

// Stripe webhook endpoint
http.route({
  path: "/webhooks/stripe",
  method: "POST",
  handler: stripeWebhook,
});

// Clerk webhook endpoint (user sync)
http.route({
  path: "/webhooks/clerk",
  method: "POST",
  handler: handleClerkWebhook,
});

export default http;
