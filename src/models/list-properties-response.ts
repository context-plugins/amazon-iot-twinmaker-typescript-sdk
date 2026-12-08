import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertySummarySchema, type PropertySummary } from "./property-summary.js";

export type ListPropertiesResponse = {
  /** A list of objects that contain information about the properties. */
  propertySummaries: PropertySummary[];
  /** The string that specifies the next page of property results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPropertiesResponseSchema: Schema<ListPropertiesResponse> = s.object<ListPropertiesResponse>(
  {
    propertySummaries: s.array(s.lazy(() => propertySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
