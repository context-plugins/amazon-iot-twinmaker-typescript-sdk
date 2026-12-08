import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentPropertyGroupRequestSchema,
  type ComponentPropertyGroupRequest,
} from "./component-property-group-request.js";
import { propertyRequestSchema, type PropertyRequest } from "./property-request.js";

export type ComponentRequest = {
  /** The description of the component request. */
  description?: string;
  /** The ID of the component type. */
  componentTypeId?: string;
  /**
   * An object that maps strings to the properties to set in the component type. Each string in the
   * mapping must be unique to this object.
   */
  properties?: Record<string, PropertyRequest>;
  /** The property groups. */
  propertyGroups?: Record<string, ComponentPropertyGroupRequest>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentRequestSchema: Schema<ComponentRequest> = s.object<ComponentRequest>(
  {
    description: s.optional(s.string()),
    componentTypeId: s.optional(s.string()),
    properties: s.optional(
      s.record(
        s.string(),
        s.lazy(() => propertyRequestSchema),
      ),
    ),
    propertyGroups: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentPropertyGroupRequestSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
