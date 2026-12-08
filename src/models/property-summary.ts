import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";
import {
  propertyDefinitionResponseSchema,
  type PropertyDefinitionResponse,
} from "./property-definition-response.js";

export type PropertySummary = {
  definition?: PropertyDefinitionResponse;
  /** This is the name of the property. */
  propertyName: string;
  value?: DataValue;
  /**
   * This flag notes whether all values of a list or map type property are returned in the API
   * response. The maximum number of values per property returned is 50.
   */
  areAllPropertyValuesReturned?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertySummarySchema: Schema<PropertySummary> = s.object<PropertySummary>(
  {
    definition: s.optional(s.lazy(() => propertyDefinitionResponseSchema)),
    propertyName: s.string(),
    value: s.optional(s.lazy(() => dataValueSchema)),
    areAllPropertyValuesReturned: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
