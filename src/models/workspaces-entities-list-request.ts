import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listEntitiesFilterSchema, type ListEntitiesFilter } from "./list-entities-filter.js";

export type WorkspacesEntitiesListRequest = {
  /** A list of objects that filter the request. Only one object is accepted as a valid input. */
  filters?: ListEntitiesFilter[];
  /**
   * The maximum number of results to return at one time. The default is 25. Valid Range: Minimum
   * value of 1. Maximum value of 250.
   */
  maxResults?: number;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntitiesListRequestSchema: Schema<WorkspacesEntitiesListRequest> =
  s.object<WorkspacesEntitiesListRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => listEntitiesFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
