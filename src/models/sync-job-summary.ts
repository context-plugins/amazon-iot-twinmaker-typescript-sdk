import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncJobStatusSchema, type SyncJobStatus } from "./sync-job-status.js";

export type SyncJobSummary = {
  /** The SyncJob summary ARN. */
  arn?: string;
  /** The ID of the workspace that contains the sync job. */
  workspaceId?: string;
  /** The sync source. */
  syncSource?: string;
  status?: SyncJobStatus;
  /** The creation date and time. */
  creationDateTime?: Date;
  /** The update date and time. */
  updateDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncJobSummarySchema: Schema<SyncJobSummary> = s.object<SyncJobSummary>(
  {
    arn: s.optional(s.string()),
    workspaceId: s.optional(s.string()),
    syncSource: s.optional(s.string()),
    status: s.optional(s.lazy(() => syncJobStatusSchema)),
    creationDateTime: s.optional(s.dateTime()),
    updateDateTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
