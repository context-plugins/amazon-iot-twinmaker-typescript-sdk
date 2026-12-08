import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncJobSummarySchema, type SyncJobSummary } from "./sync-job-summary.js";

export type ListSyncJobsResponse = {
  /** The listed SyncJob summaries. */
  syncJobSummaries?: SyncJobSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSyncJobsResponseSchema: Schema<ListSyncJobsResponse> = s.object<ListSyncJobsResponse>(
  {
    syncJobSummaries: s.optional(s.array(s.lazy(() => syncJobSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
