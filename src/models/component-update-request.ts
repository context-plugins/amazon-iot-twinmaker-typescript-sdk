import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentPropertyGroupRequestSchema,
  type ComponentPropertyGroupRequest,
} from "./component-property-group-request.js";
import { propertyRequestSchema, type PropertyRequest } from "./property-request.js";

export type ComponentUpdateRequest = {
  /** The update type of the component update request. */
  updateType?: string;
  /** The description of the component type. */
  description?: string;
  /** The ID of the component type. */
  componentTypeId?: string;
  /**
   * An object that maps strings to the properties to set in the component type update. Each string
   * in the mapping must be unique to this object.
   */
  propertyUpdates?: Record<string, PropertyRequest>;
  /** The property group updates. */
  propertyGroupUpdates?: Record<string, ComponentPropertyGroupRequest>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentUpdateRequestSchema: Schema<ComponentUpdateRequest> = s.object<ComponentUpdateRequest>(
  {
    updateType: s.optional(s.string()),
    description: s.optional(s.string()),
    componentTypeId: s.optional(s.string()),
    propertyUpdates: s.optional(
      s.record(
        s.string(),
        s.lazy(() => propertyRequestSchema),
      ),
    ),
    propertyGroupUpdates: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentPropertyGroupRequestSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
