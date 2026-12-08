import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interpolationParametersSchema, type InterpolationParameters } from "./interpolation-parameters.js";
import { propertyFilterSchema, type PropertyFilter } from "./property-filter.js";

export type WorkspacesEntityPropertiesHistoryRequest = {
  /** The ID of the entity. */
  entityId?: string;
  /** The name of the component. */
  componentName?: string;
  /**
   * This string specifies the path to the composite component, starting from the top-level
   * component.
   */
  componentPath?: string;
  /** The ID of the component type. */
  componentTypeId?: string;
  /** A list of properties whose value histories the request retrieves. */
  selectedProperties: string[];
  /** A list of objects that filter the property value history request. */
  propertyFilters?: PropertyFilter[];
  /** The date and time of the earliest property value to return. */
  startDateTime?: Date;
  /** The date and time of the latest property value to return. */
  endDateTime?: Date;
  interpolation?: InterpolationParameters;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return at one time. The default is 25. Valid Range: Minimum
   * value of 1. Maximum value of 250.
   */
  maxResults?: number;
  /** The time direction to use in the result order. */
  orderByTime?: string;
  /**
   * The ISO8601 DateTime of the earliest property value to return. For more information about the
   * ISO8601 DateTime format, see the data type PropertyValue.
   */
  startTime?: string;
  /**
   * The ISO8601 DateTime of the latest property value to return. For more information about the
   * ISO8601 DateTime format, see the data type PropertyValue.
   */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntityPropertiesHistoryRequestSchema: Schema<WorkspacesEntityPropertiesHistoryRequest> =
  s.object<WorkspacesEntityPropertiesHistoryRequest>(
    {
      entityId: s.optional(s.string()),
      componentName: s.optional(s.string()),
      componentPath: s.optional(s.string()),
      componentTypeId: s.optional(s.string()),
      selectedProperties: s.array(s.string()),
      propertyFilters: s.optional(s.array(s.lazy(() => propertyFilterSchema))),
      startDateTime: s.optional(s.dateTime()),
      endDateTime: s.optional(s.dateTime()),
      interpolation: s.optional(s.lazy(() => interpolationParametersSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      orderByTime: s.optional(s.string()),
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
