import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";
import { relationshipSchema, type Relationship } from "./relationship.js";

export type DataType = {
  /** The underlying type of the data type. */
  type: string;
  nestedType?: DataType;
  /** The allowed values for this data type. */
  allowedValues?: DataValue[];
  /** The unit of measure used in this data type. */
  unitOfMeasure?: string;
  relationship?: Relationship;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTypeSchema: Schema<DataType> = s.object<DataType>(
  {
    type: s.string(),
    nestedType: s.optional(s.lazy(() => dataTypeSchema)),
    allowedValues: s.optional(s.array(s.lazy(() => dataValueSchema))),
    unitOfMeasure: s.optional(s.string()),
    relationship: s.optional(s.lazy(() => relationshipSchema)),
  },
  { additionalProperties: s.json() },
);
