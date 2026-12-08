import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listComponentTypesFilterSchema,
  type ListComponentTypesFilter,
} from "./list-component-types-filter.js";

export type WorkspacesComponentTypesListRequest = {
  /** A list of objects that filter the request. */
  filters?: ListComponentTypesFilter[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return at one time. The default is 25. Valid Range: Minimum
   * value of 1. Maximum value of 250.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesComponentTypesListRequestSchema: Schema<WorkspacesComponentTypesListRequest> =
  s.object<WorkspacesComponentTypesListRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => listComponentTypesFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
