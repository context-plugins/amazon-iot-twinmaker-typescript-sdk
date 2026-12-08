import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutPropertyErrorEntrySchema,
  type BatchPutPropertyErrorEntry,
} from "./batch-put-property-error-entry.js";

export type BatchPutPropertyValuesResponse = {
  /** Entries that caused errors in the batch put operation. */
  errorEntries: BatchPutPropertyErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutPropertyValuesResponseSchema: Schema<BatchPutPropertyValuesResponse> =
  s.object<BatchPutPropertyValuesResponse>(
    {
      errorEntries: s.array(s.lazy(() => batchPutPropertyErrorEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
