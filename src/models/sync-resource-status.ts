import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type SyncResourceStatus = {
  /** The sync resource status state. */
  state?: string;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncResourceStatusSchema: Schema<SyncResourceStatus> = s.object<SyncResourceStatus>(
  {
    state: s.optional(s.string()),
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
