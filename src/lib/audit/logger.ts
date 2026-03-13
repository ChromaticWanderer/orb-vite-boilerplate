import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

/**
 * Hook to log audit events to Convex.
 *
 * Usage:
 * ```typescript
 * const logAudit = useAuditLog();
 * await logAudit({
 *   action: "user.updated",
 *   entityType: "user",
 *   entityId: "123",
 *   userId: "clerk_user_id",
 * });
 * ```
 */
export function useAuditLog() {
  const logEvent = useMutation(api.audit.logEvent);

  return async (params: {
    action: string;
    entityType: string;
    entityId: string;
    userId: string;
    metadata?: Record<string, unknown>;
  }) => {
    await logEvent({
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      userId: params.userId,
      metadata: params.metadata,
    });
  };
}
