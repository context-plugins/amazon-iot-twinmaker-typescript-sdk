import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentSummarySchema, type ComponentSummary } from "./component-summary.js";

export type ListComponentsResponse = {
  /** A list of objects that contain information about the components. */
  componentSummaries: ComponentSummary[];
  /** The string that specifies the next page of component results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentsResponseSchema: Schema<ListComponentsResponse> = s.object<ListComponentsResponse>(
  {
    componentSummaries: s.array(s.lazy(() => componentSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
