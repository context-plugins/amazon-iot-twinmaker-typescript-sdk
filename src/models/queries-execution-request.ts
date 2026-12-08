import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueriesExecutionRequest = {
  /** The ID of the workspace. */
  workspaceId: string;
  /** The query statement. */
  queryStatement: string;
  /** The maximum number of results to return at one time. The default is 50. */
  maxResults?: number;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queriesExecutionRequestSchema: Schema<QueriesExecutionRequest> =
  s.object<QueriesExecutionRequest>(
    {
      workspaceId: s.string(),
      queryStatement: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
