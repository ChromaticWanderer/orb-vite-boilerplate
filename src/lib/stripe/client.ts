import { loadStripe, type Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null> | null = null;

/**
 * Get or initialize the Stripe client.
 * Returns null if VITE_STRIPE_PUBLISHABLE_KEY is not set.
 */
export function getStripe(): Promise<Stripe | null> {
  const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
  if (!key) return Promise.resolve(null);

  if (!stripePromise) {
    stripePromise = loadStripe(key);
  }
  return stripePromise;
}

/**
 * Redirect to Stripe Checkout.
 * Call a Convex action to create the checkout session on the server,
 * then redirect the user to Stripe.
 *
 * @param sessionUrl - The Stripe Checkout URL returned from your Convex action
 */
export function redirectToCheckout(sessionUrl: string) {
  window.location.href = sessionUrl;
}
