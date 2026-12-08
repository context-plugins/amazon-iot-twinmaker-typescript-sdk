import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type EntitySummary = {
  /** The ID of the entity. */
  entityId: string;
  /** The name of the entity. */
  entityName: string;
  /** The ARN of the entity. */
  arn: string;
  /** The ID of the parent entity. */
  parentEntityId?: string;
  status: Status;
  /** The description of the entity. */
  description?: string;
  /** An eventual Boolean value that specifies whether the entity has child entities or not. */
  hasChildEntities?: boolean;
  /** The date and time when the entity was created. */
  creationDateTime: Date;
  /** The last date and time when the entity was updated. */
  updateDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitySummarySchema: Schema<EntitySummary> = s.object<EntitySummary>(
  {
    entityId: s.string(),
    entityName: s.string(),
    arn: s.string(),
    parentEntityId: s.optional(s.string()),
    status: statusSchema,
    description: s.optional(s.string()),
    hasChildEntities: s.optional(s.boolean()),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
