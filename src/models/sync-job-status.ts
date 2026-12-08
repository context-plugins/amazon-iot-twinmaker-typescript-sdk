import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type SyncJobStatus = {
  /** The SyncJob status state. */
  state?: string;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncJobStatusSchema: Schema<SyncJobStatus> = s.object<SyncJobStatus>(
  {
    state: s.optional(s.string()),
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
