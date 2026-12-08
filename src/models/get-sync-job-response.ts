import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncJobStatusSchema, type SyncJobStatus } from "./sync-job-status.js";

export type GetSyncJobResponse = {
  /** The sync job ARN. */
  arn: string;
  /** The ID of the workspace that contains the sync job. */
  workspaceId: string;
  /** The sync soucre. Currently the only supported syncSource is SITEWISE . */
  syncSource: string;
  /** The sync IAM role. */
  syncRole: string;
  status: SyncJobStatus;
  /** The creation date and time. */
  creationDateTime: Date;
  /** The update date and time. */
  updateDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSyncJobResponseSchema: Schema<GetSyncJobResponse> = s.object<GetSyncJobResponse>(
  {
    arn: s.string(),
    workspaceId: s.string(),
    syncSource: s.string(),
    syncRole: s.string(),
    status: syncJobStatusSchema,
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
