import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncResourceFilterSchema, type SyncResourceFilter } from "./sync-resource-filter.js";

export type WorkspacesSyncJobsResourcesListRequest = {
  /**
   * A list of objects that filter the request. The following filter combinations are supported:
   * Filter with state Filter with ResourceType and ResourceId Filter with ResourceType and
   * ExternalId
   */
  filters?: SyncResourceFilter[];
  /**
   * The maximum number of results to return at one time. The default is 50. Valid Range: Minimum
   * value of 0. Maximum value of 200.
   */
  maxResults?: number;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesSyncJobsResourcesListRequestSchema: Schema<WorkspacesSyncJobsResourcesListRequest> =
  s.object<WorkspacesSyncJobsResourcesListRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => syncResourceFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
