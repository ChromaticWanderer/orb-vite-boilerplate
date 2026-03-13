import * as Sentry from "@sentry/react";

/**
 * Initialize Sentry for error tracking.
 * Gated behind VITE_SENTRY_DSN — if not set, this is a no-op.
 */
export function initSentry() {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return;

  Sentry.init({
    dsn,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration(),
    ],
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
  });
}

/** Capture an exception with Sentry (no-op if not initialized) */
export function captureException(error: unknown) {
  Sentry.captureException(error);
}

/** Set the current user context for Sentry */
export function setUser(user: { id: string; email: string } | null) {
  Sentry.setUser(user);
}
