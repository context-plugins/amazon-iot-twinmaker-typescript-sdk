import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParentEntityUpdateRequest = {
  /** The type of the update. */
  updateType: string;
  /** The ID of the parent entity. */
  parentEntityId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentEntityUpdateRequestSchema: Schema<ParentEntityUpdateRequest> =
  s.object<ParentEntityUpdateRequest>(
    {
      updateType: s.string(),
      parentEntityId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
