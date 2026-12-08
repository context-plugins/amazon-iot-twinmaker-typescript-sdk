import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityPropertyReferenceSchema, type EntityPropertyReference } from "./entity-property-reference.js";
import { propertyValueSchema, type PropertyValue } from "./property-value.js";

export type PropertyValueHistory = {
  entityPropertyReference: EntityPropertyReference;
  /**
   * A list of objects that contain information about the values in the history of a time series
   * property.
   */
  values?: PropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValueHistorySchema: Schema<PropertyValueHistory> = s.object<PropertyValueHistory>(
  {
    entityPropertyReference: entityPropertyReferenceSchema,
    values: s.optional(s.array(s.lazy(() => propertyValueSchema))),
  },
  { additionalProperties: s.json() },
);
