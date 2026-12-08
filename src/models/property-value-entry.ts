import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityPropertyReferenceSchema, type EntityPropertyReference } from "./entity-property-reference.js";
import { propertyValueSchema, type PropertyValue } from "./property-value.js";

export type PropertyValueEntry = {
  entityPropertyReference: EntityPropertyReference;
  /** A list of objects that specify time series property values. */
  propertyValues?: PropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValueEntrySchema: Schema<PropertyValueEntry> = s.object<PropertyValueEntry>(
  {
    entityPropertyReference: entityPropertyReferenceSchema,
    propertyValues: s.optional(s.array(s.lazy(() => propertyValueSchema))),
  },
  { additionalProperties: s.json() },
);
