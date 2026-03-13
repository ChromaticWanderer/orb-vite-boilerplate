/**
 * Email template helpers.
 * These generate HTML strings for use with Resend in Convex actions.
 */

export function getWelcomeTemplate(name: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #1a1a1a;">Welcome, ${name}!</h1>
      <p style="color: #666; line-height: 1.6;">
        Thanks for signing up. We're excited to have you on board.
      </p>
      <p style="color: #666; line-height: 1.6;">
        Get started by exploring your dashboard.
      </p>
      <a
        href="{APP_URL}/dashboard"
        style="display: inline-block; background: #1a1a1a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;"
      >
        Go to Dashboard
      </a>
    </div>
  `;
}

export function getNotificationTemplate(
  title: string,
  message: string
): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1a1a1a;">${title}</h2>
      <p style="color: #666; line-height: 1.6;">${message}</p>
    </div>
  `;
}

export function getPasswordResetTemplate(resetUrl: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1a1a1a;">Reset Your Password</h2>
      <p style="color: #666; line-height: 1.6;">
        Click the button below to reset your password. This link expires in 1 hour.
      </p>
      <a
        href="${resetUrl}"
        style="display: inline-block; background: #1a1a1a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;"
      >
        Reset Password
      </a>
      <p style="color: #999; font-size: 12px; margin-top: 24px;">
        If you didn't request this, you can safely ignore this email.
      </p>
    </div>
  `;
}
