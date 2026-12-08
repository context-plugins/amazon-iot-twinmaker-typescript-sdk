import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComponentPropertyGroupResponse = {
  /** The group type. */
  groupType: string;
  /** The names of properties */
  propertyNames: string[];
  /** A Boolean value that specifies whether the property group is inherited from a parent entity */
  isInherited: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentPropertyGroupResponseSchema: Schema<ComponentPropertyGroupResponse> =
  s.object<ComponentPropertyGroupResponse>(
    {
      groupType: s.string(),
      propertyNames: s.array(s.string()),
      isInherited: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
