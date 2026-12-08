import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentUpdateRequestSchema, type ComponentUpdateRequest } from "./component-update-request.js";
import {
  compositeComponentUpdateRequestSchema,
  type CompositeComponentUpdateRequest,
} from "./composite-component-update-request.js";
import {
  parentEntityUpdateRequestSchema,
  type ParentEntityUpdateRequest,
} from "./parent-entity-update-request.js";

export type WorkspacesEntitiesRequestUpdateEntity = {
  /** The name of the entity. */
  entityName?: string;
  /** The description of the entity. */
  description?: string;
  /**
   * An object that maps strings to the component updates in the request. Each string in the mapping
   * must be unique to this object.
   */
  componentUpdates?: Record<string, ComponentUpdateRequest>;
  /**
   * This is an object that maps strings to compositeComponent updates in the request. Each key of
   * the map represents the componentPath of the compositeComponent.
   */
  compositeComponentUpdates?: Record<string, CompositeComponentUpdateRequest>;
  parentEntityUpdate?: ParentEntityUpdateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntitiesRequestUpdateEntitySchema: Schema<WorkspacesEntitiesRequestUpdateEntity> =
  s.object<WorkspacesEntitiesRequestUpdateEntity>(
    {
      entityName: s.optional(s.string()),
      description: s.optional(s.string()),
      componentUpdates: s.optional(
        s.record(
          s.string(),
          s.lazy(() => componentUpdateRequestSchema),
        ),
      ),
      compositeComponentUpdates: s.optional(
        s.record(
          s.string(),
          s.lazy(() => compositeComponentUpdateRequestSchema),
        ),
      ),
      parentEntityUpdate: s.optional(s.lazy(() => parentEntityUpdateRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
