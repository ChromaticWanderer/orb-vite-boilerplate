import { httpAction } from "./_generated/server";

/**
 * Clerk webhook handler — syncs user data from Clerk to Convex.
 *
 * Configure your Clerk webhook to point to:
 *   https://YOUR_CONVEX_URL/webhooks/clerk
 *
 * Subscribe to events: user.created, user.updated, user.deleted
 */
export const handleClerkWebhook = httpAction(async (ctx, request) => {
  const body = await request.text();

  // In production, verify the webhook signature using svix.
  // See: https://clerk.com/docs/integrations/webhooks/sync-data
  let event: {
    type: string;
    data: Record<string, unknown>;
  };

  try {
    event = JSON.parse(body);
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  switch (event.type) {
    case "user.created":
    case "user.updated": {
      const data = event.data;
      const emailAddress = (
        data.email_addresses as Array<{
          email_address: string;
          id: string;
        }>
      )?.[0]?.email_address;

      if (emailAddress) {
        await ctx.runMutation(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          "users:createOrUpdateUser" as any,
          {
            clerkId: data.id as string,
            email: emailAddress,
            firstName: (data.first_name as string) || undefined,
            lastName: (data.last_name as string) || undefined,
            imageUrl: (data.image_url as string) || undefined,
          }
        );
      }
      break;
    }

    case "user.deleted": {
      // Optionally handle user deletion
      // For now, we keep user data but could mark as deleted
      break;
    }
  }

  return new Response("OK", { status: 200 });
});
