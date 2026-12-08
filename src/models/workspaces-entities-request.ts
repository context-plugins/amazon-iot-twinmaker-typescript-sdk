import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentRequestSchema, type ComponentRequest } from "./component-request.js";
import {
  compositeComponentRequestSchema,
  type CompositeComponentRequest,
} from "./composite-component-request.js";

export type WorkspacesEntitiesRequest = {
  /** The ID of the entity. */
  entityId?: string;
  /** The name of the entity. */
  entityName: string;
  /** The description of the entity. */
  description?: string;
  /**
   * An object that maps strings to the components in the entity. Each string in the mapping must be
   * unique to this object.
   */
  components?: Record<string, ComponentRequest>;
  /**
   * This is an object that maps strings to compositeComponent updates in the request. Each key of
   * the map represents the componentPath of the compositeComponent.
   */
  compositeComponents?: Record<string, CompositeComponentRequest>;
  /** The ID of the entity's parent entity. */
  parentEntityId?: string;
  /** Metadata that you can use to manage the entity. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntitiesRequestSchema: Schema<WorkspacesEntitiesRequest> =
  s.object<WorkspacesEntitiesRequest>(
    {
      entityId: s.optional(s.string()),
      entityName: s.string(),
      description: s.optional(s.string()),
      components: s.optional(
        s.record(
          s.string(),
          s.lazy(() => componentRequestSchema),
        ),
      ),
      compositeComponents: s.optional(
        s.record(
          s.string(),
          s.lazy(() => compositeComponentRequestSchema),
        ),
      ),
      parentEntityId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
