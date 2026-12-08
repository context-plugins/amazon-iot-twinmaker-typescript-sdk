import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSyncJobResponse = {
  /** The SyncJob ARN. */
  arn: string;
  /** The date and time for the SyncJob creation. */
  creationDateTime: Date;
  /** The SyncJob response state. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSyncJobResponseSchema: Schema<CreateSyncJobResponse> = s.object<CreateSyncJobResponse>(
  {
    arn: s.string(),
    creationDateTime: s.dateTime(),
    state: s.string(),
  },
  { additionalProperties: s.json() },
);
