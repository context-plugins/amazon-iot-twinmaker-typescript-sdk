import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";
import { propertyLatestValueSchema, type PropertyLatestValue } from "./property-latest-value.js";

export type GetPropertyValueResponse = {
  /**
   * An object that maps strings to the properties and latest property values in the response. Each
   * string in the mapping must be unique to this object.
   */
  propertyValues?: Record<string, PropertyLatestValue>;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** A table of property values. */
  tabularPropertyValues?: DataValue[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPropertyValueResponseSchema: Schema<GetPropertyValueResponse> =
  s.object<GetPropertyValueResponse>(
    {
      propertyValues: s.optional(
        s.record(
          s.string(),
          s.lazy(() => propertyLatestValueSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
      tabularPropertyValues: s.optional(s.array(s.array(s.lazy(() => dataValueSchema)))),
    },
    { additionalProperties: s.json() },
  );
