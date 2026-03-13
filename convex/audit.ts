import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/** Log an audit event */
export const logEvent = mutation({
  args: {
    action: v.string(),
    entityType: v.string(),
    entityId: v.string(),
    userId: v.string(),
    metadata: v.optional(v.any()),
    ipAddress: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("audit_logs", {
      action: args.action,
      entityType: args.entityType,
      entityId: args.entityId,
      userId: args.userId,
      metadata: args.metadata,
      ipAddress: args.ipAddress,
      timestamp: Date.now(),
    });
  },
});

/** Get audit events by user ID */
export const getEventsByUser = query({
  args: {
    userId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;
    return await ctx.db
      .query("audit_logs")
      .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(limit);
  },
});

/** Get audit events by entity */
export const getEventsByEntity = query({
  args: {
    entityType: v.string(),
    entityId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;
    return await ctx.db
      .query("audit_logs")
      .withIndex("by_entity", (q) =>
        q.eq("entityType", args.entityType).eq("entityId", args.entityId)
      )
      .order("desc")
      .take(limit);
  },
});
