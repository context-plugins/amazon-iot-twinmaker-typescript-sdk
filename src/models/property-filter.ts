import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";

export type PropertyFilter = {
  /** The property name associated with this property filter. */
  propertyName?: string;
  /** The operator associated with this property filter. */
  operator?: string;
  value?: DataValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyFilterSchema: Schema<PropertyFilter> = s.object<PropertyFilter>(
  {
    propertyName: s.optional(s.string()),
    operator: s.optional(s.string()),
    value: s.optional(s.lazy(() => dataValueSchema)),
  },
  { additionalProperties: s.json() },
);
