import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValueEntrySchema, type PropertyValueEntry } from "./property-value-entry.js";

export type BatchPutPropertyError = {
  /** The error code. */
  errorCode: string;
  /** The error message. */
  errorMessage: string;
  entry: PropertyValueEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutPropertyErrorSchema: Schema<BatchPutPropertyError> = s.object<BatchPutPropertyError>(
  {
    errorCode: s.string(),
    errorMessage: s.string(),
    entry: propertyValueEntrySchema,
  },
  { additionalProperties: s.json() },
);
