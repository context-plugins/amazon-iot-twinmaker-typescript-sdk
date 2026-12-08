import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderBySchema, type OrderBy } from "./order-by.js";
import { propertyFilterSchema, type PropertyFilter } from "./property-filter.js";

export type TabularConditions = {
  /** Filter criteria that orders the output. It can be sorted in ascending or descending order. */
  orderBy?: OrderBy[];
  /**
   * You can filter the request using various logical operators and a key-value format. For example:
   * {"key": "serverType", "value": "webServer"}
   */
  propertyFilters?: PropertyFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tabularConditionsSchema: Schema<TabularConditions> = s.object<TabularConditions>(
  {
    orderBy: s.optional(s.array(s.lazy(() => orderBySchema))),
    propertyFilters: s.optional(s.array(s.lazy(() => propertyFilterSchema))),
  },
  { additionalProperties: s.json() },
);
