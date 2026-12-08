import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEntityResponse = {
  /** The ID of the entity. */
  entityId: string;
  /** The ARN of the entity. */
  arn: string;
  /** The date and time when the entity was created. */
  creationDateTime: Date;
  /** The current state of the entity. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEntityResponseSchema: Schema<CreateEntityResponse> = s.object<CreateEntityResponse>(
  {
    entityId: s.string(),
    arn: s.string(),
    creationDateTime: s.dateTime(),
    state: s.string(),
  },
  { additionalProperties: s.json() },
);
