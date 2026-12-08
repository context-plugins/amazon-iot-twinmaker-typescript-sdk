import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationshipValueSchema, type RelationshipValue } from "./relationship-value.js";

export type DataValue = {
  /** A Boolean value. */
  booleanValue?: boolean;
  /** A double value. */
  doubleValue?: number;
  /** An integer value. */
  integerValue?: number;
  /** A long value. */
  longValue?: number;
  /** A string value. */
  stringValue?: string;
  /** A list of multiple values. */
  listValue?: DataValue[];
  /** An object that maps strings to multiple DataValue objects. */
  mapValue?: Record<string, DataValue>;
  relationshipValue?: RelationshipValue;
  /** An expression that produces the value. */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataValueSchema: Schema<DataValue> = s.object<DataValue>(
  {
    booleanValue: s.optional(s.boolean()),
    doubleValue: s.optional(s.float64()),
    integerValue: s.optional(s.int()),
    longValue: s.optional(s.int()),
    stringValue: s.optional(s.string()),
    listValue: s.optional(s.array(s.lazy(() => dataValueSchema))),
    mapValue: s.optional(
      s.record(
        s.string(),
        s.lazy(() => dataValueSchema),
      ),
    ),
    relationshipValue: s.optional(s.lazy(() => relationshipValueSchema)),
    expression: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
