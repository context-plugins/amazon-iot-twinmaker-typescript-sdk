import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ListMetadataTransferJobsFilter = {
  /** The workspace Id. */
  workspaceId?: string;
  /** The filter state. */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetadataTransferJobsFilterSchema: Schema<ListMetadataTransferJobsFilter> =
  s.object<ListMetadataTransferJobsFilter>(
    {
      workspaceId: s.optional(s.string()),
      state: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
