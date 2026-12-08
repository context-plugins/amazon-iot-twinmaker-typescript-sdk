import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { componentResponseSchema, type ComponentResponse } from "./component-response.js";
import { statusSchema, type Status } from "./status.js";

export type GetEntityResponse = {
  /** The ID of the entity. */
  entityId: string;
  /** The name of the entity. */
  entityName: string;
  /** The ARN of the entity. */
  arn: string;
  status: Status;
  /** The ID of the workspace. */
  workspaceId: string;
  /** The description of the entity. */
  description?: string;
  /**
   * An object that maps strings to the components in the entity. Each string in the mapping must be
   * unique to this object.
   */
  components?: Record<string, ComponentResponse>;
  /** The ID of the parent entity for this entity. */
  parentEntityId: string;
  /** A Boolean value that specifies whether the entity has associated child entities. */
  hasChildEntities: boolean;
  /** The date and time when the entity was created. */
  creationDateTime: Date;
  /** The date and time when the entity was last updated. */
  updateDateTime: Date;
  /** The syncSource of the sync job, if this entity was created by a sync job. */
  syncSource?: string;
  /**
   * This flag notes whether all components are returned in the API response. The maximum number of
   * components returned is 30.
   */
  areAllComponentsReturned?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEntityResponseSchema: Schema<GetEntityResponse> = s.object<GetEntityResponse>(
  {
    entityId: s.string(),
    entityName: s.string(),
    arn: s.string(),
    status: statusSchema,
    workspaceId: s.string(),
    description: s.optional(s.string()),
    components: s.optional(
      s.record(
        s.string(),
        s.lazy(() => componentResponseSchema),
      ),
    ),
    parentEntityId: s.string(),
    hasChildEntities: s.boolean(),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
    syncSource: s.optional(s.string()),
    areAllComponentsReturned: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
