import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesSyncJobsListRequest = {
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

export const workspacesSyncJobsListRequestSchema: Schema<WorkspacesSyncJobsListRequest> =
  s.object<WorkspacesSyncJobsListRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
