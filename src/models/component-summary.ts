import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  componentPropertyGroupResponseSchema,
  type ComponentPropertyGroupResponse,
} from "./component-property-group-response.js";
import { statusSchema, type Status } from "./status.js";

export type ComponentSummary = {
  /** The name of the component. */
  componentName: string;
  /** The ID of the component type. */
  componentTypeId: string;
  /** The name of the property definition set in the request. */
  definedIn?: string;
  /** The description of the component request. */
  description?: string;
  /** The property groups. */
  propertyGroups?: Record<string, ComponentPropertyGroupResponse>;
  status: Status;
  /** The syncSource of the sync job, if this entity was created by a sync job. */
  syncSource?: string;
  /**
   * This string specifies the path to the composite component, starting from the top-level
   * component.
   */
  componentPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentSummarySchema: Schema<ComponentSummary> = s.object<ComponentSummary>(
  {
    componentName: s.string(),
    componentTypeId: s.string(),
    definedIn: s.optional(s.string()),
    description: s.optional(s.string()),
    propertyGroups: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentPropertyGroupResponseSchema),
      ),
    ),
    status: statusSchema,
    syncSource: s.optional(s.string()),
    componentPath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
