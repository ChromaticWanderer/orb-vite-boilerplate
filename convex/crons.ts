import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Example: daily cleanup of old audit logs (older than 90 days)
crons.daily(
  "cleanup old audit logs",
  { hourUTC: 3, minuteUTC: 0 },
  internal.cronHandlers.cleanupOldAuditLogs
);

export default crons;
