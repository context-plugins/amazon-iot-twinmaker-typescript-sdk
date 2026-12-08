import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SyncResourceFilter = {
  /** The sync resource filter's state. */
  state?: string;
  /** The sync resource filter resource type */
  resourceType?: string;
  /** The sync resource filter resource ID. */
  resourceId?: string;
  /** The external ID. */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncResourceFilterSchema: Schema<SyncResourceFilter> = s.object<SyncResourceFilter>(
  {
    state: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    externalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
