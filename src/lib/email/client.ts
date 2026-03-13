/**
 * Resend email client initialization.
 *
 * NOTE: In a Vite + Convex setup, emails should be sent from Convex actions
 * (server-side), not from the client. This file provides the pattern for
 * use in Convex Node.js actions.
 *
 * Example Convex action:
 * ```typescript
 * // convex/emails.ts
 * import { action } from "./_generated/server";
 * import { Resend } from "resend";
 *
 * const resend = new Resend(process.env.RESEND_API_KEY);
 *
 * export const sendWelcomeEmail = action({
 *   args: { email: v.string(), name: v.string() },
 *   handler: async (ctx, args) => {
 *     await resend.emails.send({
 *       from: process.env.EMAIL_FROM!,
 *       to: args.email,
 *       subject: "Welcome!",
 *       html: getWelcomeTemplate(args.name),
 *     });
 *   },
 * });
 * ```
 */

export const EMAIL_TEMPLATES = {
  welcome: "welcome",
  notification: "notification",
  passwordReset: "password-reset",
} as const;

export type EmailTemplate = (typeof EMAIL_TEMPLATES)[keyof typeof EMAIL_TEMPLATES];
