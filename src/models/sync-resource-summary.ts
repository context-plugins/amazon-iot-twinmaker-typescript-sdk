import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { syncResourceStatusSchema, type SyncResourceStatus } from "./sync-resource-status.js";

export type SyncResourceSummary = {
  /** The resource type. */
  resourceType?: string;
  /** The external ID. */
  externalId?: string;
  /** The resource ID. */
  resourceId?: string;
  status?: SyncResourceStatus;
  /** The update date and time. */
  updateDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncResourceSummarySchema: Schema<SyncResourceSummary> = s.object<SyncResourceSummary>(
  {
    resourceType: s.optional(s.string()),
    externalId: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    status: s.optional(s.lazy(() => syncResourceStatusSchema)),
    updateDateTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
