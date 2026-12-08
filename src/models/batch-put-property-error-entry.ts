import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchPutPropertyErrorSchema, type BatchPutPropertyError } from "./batch-put-property-error.js";

export type BatchPutPropertyErrorEntry = {
  /**
   * A list of objects that contain information about errors returned by the BatchPutProperty
   * action.
   */
  errors: BatchPutPropertyError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutPropertyErrorEntrySchema: Schema<BatchPutPropertyErrorEntry> =
  s.object<BatchPutPropertyErrorEntry>(
    {
      errors: s.array(s.lazy(() => batchPutPropertyErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
