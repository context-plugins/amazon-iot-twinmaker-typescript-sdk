import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncResourceSummarySchema, type SyncResourceSummary } from "./sync-resource-summary.js";

export type ListSyncResourcesResponse = {
  /** The sync resources. */
  syncResources?: SyncResourceSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSyncResourcesResponseSchema: Schema<ListSyncResourcesResponse> =
  s.object<ListSyncResourcesResponse>(
    {
      syncResources: s.optional(s.array(s.lazy(() => syncResourceSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
