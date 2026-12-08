import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentPropertyGroupResponseSchema,
  type ComponentPropertyGroupResponse,
} from "./component-property-group-response.js";
import { componentSummarySchema, type ComponentSummary } from "./component-summary.js";
import { propertyResponseSchema, type PropertyResponse } from "./property-response.js";
import { statusSchema, type Status } from "./status.js";

export type ComponentResponse = {
  /** The name of the component. */
  componentName?: string;
  /** The description of the component type. */
  description?: string;
  /** The ID of the component type. */
  componentTypeId?: string;
  status?: Status;
  /** The name of the property definition set in the request. */
  definedIn?: string;
  /**
   * An object that maps strings to the properties to set in the component type. Each string in the
   * mapping must be unique to this object.
   */
  properties?: Record<string, PropertyResponse>;
  /** The property groups. */
  propertyGroups?: Record<string, ComponentPropertyGroupResponse>;
  /** The syncSource of the sync job, if this entity was created by a sync job. */
  syncSource?: string;
  /**
   * This flag notes whether all properties of the component are returned in the API response. The
   * maximum number of properties returned is 800.
   */
  areAllPropertiesReturned?: boolean;
  /** This lists objects that contain information about the compositeComponents. */
  compositeComponents?: Record<string, ComponentSummary>;
  /** This flag notes whether all compositeComponents are returned in the API response. */
  areAllCompositeComponentsReturned?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentResponseSchema: Schema<ComponentResponse> = s.object<ComponentResponse>(
  {
    componentName: s.optional(s.string()),
    description: s.optional(s.string()),
    componentTypeId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    definedIn: s.optional(s.string()),
    properties: s.optional(
      s.record(
        s.string(),
        s.lazy(() => propertyResponseSchema),
      ),
    ),
    propertyGroups: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentPropertyGroupResponseSchema),
      ),
    ),
    syncSource: s.optional(s.string()),
    areAllPropertiesReturned: s.optional(s.boolean()),
    compositeComponents: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentSummarySchema),
      ),
    ),
    areAllCompositeComponentsReturned: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
