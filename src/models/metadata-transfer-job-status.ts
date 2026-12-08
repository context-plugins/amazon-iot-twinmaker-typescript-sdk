import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";

export type MetadataTransferJobStatus = {
  /** The metadata transfer job state. */
  state?: string;
  error?: ErrorDetails;
  /** The queued position. */
  queuedPosition?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataTransferJobStatusSchema: Schema<MetadataTransferJobStatus> =
  s.object<MetadataTransferJobStatus>(
    {
      state: s.optional(s.string()),
      error: s.optional(s.lazy(() => errorDetailsSchema)),
      queuedPosition: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
