import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PropertyGroupRequest = {
  /** The group type. */
  groupType?: string;
  /** The names of properties. */
  propertyNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyGroupRequestSchema: Schema<PropertyGroupRequest> = s.object<PropertyGroupRequest>(
  {
    groupType: s.optional(s.string()),
    propertyNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
