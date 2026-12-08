import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tabularConditionsSchema, type TabularConditions } from "./tabular-conditions.js";

export type WorkspacesEntityPropertiesValueRequest = {
  /** The name of the component whose property values the operation returns. */
  componentName?: string;
  /**
   * This string specifies the path to the composite component, starting from the top-level
   * component.
   */
  componentPath?: string;
  /** The ID of the component type whose property values the operation returns. */
  componentTypeId?: string;
  /** The ID of the entity whose property values the operation returns. */
  entityId?: string;
  /** The properties whose values the operation returns. */
  selectedProperties: string[];
  /**
   * The maximum number of results to return at one time. The default is 25. Valid Range: Minimum
   * value of 1. Maximum value of 250.
   */
  maxResults?: number;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** The property group name. */
  propertyGroupName?: string;
  tabularConditions?: TabularConditions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntityPropertiesValueRequestSchema: Schema<WorkspacesEntityPropertiesValueRequest> =
  s.object<WorkspacesEntityPropertiesValueRequest>(
    {
      componentName: s.optional(s.string()),
      componentPath: s.optional(s.string()),
      componentTypeId: s.optional(s.string()),
      entityId: s.optional(s.string()),
      selectedProperties: s.array(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      propertyGroupName: s.optional(s.string()),
      tabularConditions: s.optional(s.lazy(() => tabularConditionsSchema)),
    },
    { additionalProperties: s.json() },
  );
