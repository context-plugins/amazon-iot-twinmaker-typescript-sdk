import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentPropertyGroupRequest = {
  /** The group type. */
  groupType?: string;
  /** The property names. */
  propertyNames?: string[];
  /** The update type. */
  updateType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentPropertyGroupRequestSchema: Schema<ComponentPropertyGroupRequest> =
  s.object<ComponentPropertyGroupRequest>(
    {
      groupType: s.optional(s.string()),
      propertyNames: s.optional(s.array(s.string())),
      updateType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
