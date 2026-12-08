import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSyncJobResponse = {
  /** The SyncJob response state. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSyncJobResponseSchema: Schema<DeleteSyncJobResponse> = s.object<DeleteSyncJobResponse>(
  {
    state: s.string(),
  },
  { additionalProperties: s.json() },
);
