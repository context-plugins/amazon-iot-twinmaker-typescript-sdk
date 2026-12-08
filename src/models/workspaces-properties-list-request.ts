import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesPropertiesListRequest = {
  /** The name of the component whose properties are returned by the operation. */
  componentName?: string;
  /**
   * This string specifies the path to the composite component, starting from the top-level
   * component.
   */
  componentPath?: string;
  /** The ID for the entity whose metadata (component/properties) is returned by the operation. */
  entityId: string;
  /** The maximum number of results returned at one time. The default is 25. */
  maxResults?: number;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPropertiesListRequestSchema: Schema<WorkspacesPropertiesListRequest> =
  s.object<WorkspacesPropertiesListRequest>(
    {
      componentName: s.optional(s.string()),
      componentPath: s.optional(s.string()),
      entityId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
