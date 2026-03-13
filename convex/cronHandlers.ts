import { internalMutation } from "./_generated/server";

const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

/** Clean up audit logs older than 90 days */
export const cleanupOldAuditLogs = internalMutation({
  args: {},
  handler: async (ctx) => {
    const cutoff = Date.now() - NINETY_DAYS_MS;

    const oldLogs = await ctx.db
      .query("audit_logs")
      .filter((q) => q.lt(q.field("timestamp"), cutoff))
      .take(100); // Process in batches

    for (const log of oldLogs) {
      await ctx.db.delete(log._id);
    }

    return { deleted: oldLogs.length };
  },
});
