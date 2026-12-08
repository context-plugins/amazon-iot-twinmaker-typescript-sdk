import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValueHistorySchema, type PropertyValueHistory } from "./property-value-history.js";

export type GetPropertyValueHistoryResponse = {
  /**
   * An object that maps strings to the property definitions in the component type. Each string in
   * the mapping must be unique to this object.
   */
  propertyValues: PropertyValueHistory[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPropertyValueHistoryResponseSchema: Schema<GetPropertyValueHistoryResponse> =
  s.object<GetPropertyValueHistoryResponse>(
    {
      propertyValues: s.array(s.lazy(() => propertyValueHistorySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
