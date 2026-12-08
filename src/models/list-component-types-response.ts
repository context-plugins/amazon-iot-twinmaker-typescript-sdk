import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentTypeSummarySchema, type ComponentTypeSummary } from "./component-type-summary.js";

export type ListComponentTypesResponse = {
  /** The ID of the workspace. */
  workspaceId: string;
  /** A list of objects that contain information about the component types. */
  componentTypeSummaries: ComponentTypeSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Specifies the maximum number of results to display. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentTypesResponseSchema: Schema<ListComponentTypesResponse> =
  s.object<ListComponentTypesResponse>(
    {
      workspaceId: s.string(),
      componentTypeSummaries: s.array(s.lazy(() => componentTypeSummarySchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
