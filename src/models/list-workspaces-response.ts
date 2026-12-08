import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSummarySchema, type WorkspaceSummary } from "./workspace-summary.js";

export type ListWorkspacesResponse = {
  /** A list of objects that contain information about the workspaces. */
  workspaceSummaries?: WorkspaceSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspacesResponseSchema: Schema<ListWorkspacesResponse> = s.object<ListWorkspacesResponse>(
  {
    workspaceSummaries: s.optional(s.array(s.lazy(() => workspaceSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
