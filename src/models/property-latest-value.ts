import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";
import { entityPropertyReferenceSchema, type EntityPropertyReference } from "./entity-property-reference.js";

export type PropertyLatestValue = {
  propertyReference: EntityPropertyReference;
  propertyValue?: DataValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyLatestValueSchema: Schema<PropertyLatestValue> = s.object<PropertyLatestValue>(
  {
    propertyReference: entityPropertyReferenceSchema,
    propertyValue: s.optional(s.lazy(() => dataValueSchema)),
  },
  { additionalProperties: s.json() },
);
