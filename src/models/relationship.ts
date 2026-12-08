import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Relationship = {
  /** The ID of the target component type associated with this relationship. */
  targetComponentTypeId?: string;
  /** The type of the relationship. */
  relationshipType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipSchema: Schema<Relationship> = s.object<Relationship>(
  {
    targetComponentTypeId: s.optional(s.string()),
    relationshipType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
