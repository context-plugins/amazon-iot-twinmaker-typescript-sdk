import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesSyncJobsRequest = {
  /**
   * The SyncJob IAM role. This IAM role is used by the SyncJob to read from the syncSource, and
   * create, update, or delete the corresponding resources.
   */
  syncRole: string;
  /** The SyncJob tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesSyncJobsRequestSchema: Schema<WorkspacesSyncJobsRequest> =
  s.object<WorkspacesSyncJobsRequest>(
    {
      syncRole: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
