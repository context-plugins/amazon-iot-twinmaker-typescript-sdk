import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySummarySchema, type EntitySummary } from "./entity-summary.js";

export type ListEntitiesResponse = {
  /** A list of objects that contain information about the entities. */
  entitySummaries?: EntitySummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntitiesResponseSchema: Schema<ListEntitiesResponse> = s.object<ListEntitiesResponse>(
  {
    entitySummaries: s.optional(s.array(s.lazy(() => entitySummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
