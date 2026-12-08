import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationshipValue = {
  /** The ID of the target entity associated with this relationship value. */
  targetEntityId?: string;
  /** The name of the target component associated with the relationship value. */
  targetComponentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipValueSchema: Schema<RelationshipValue> = s.object<RelationshipValue>(
  {
    targetEntityId: s.optional(s.string()),
    targetComponentName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
