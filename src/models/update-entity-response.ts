import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEntityResponse = {
  /** The date and time when the entity was last updated. */
  updateDateTime: Date;
  /** The current state of the entity update. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEntityResponseSchema: Schema<UpdateEntityResponse> = s.object<UpdateEntityResponse>(
  {
    updateDateTime: s.dateTime(),
    state: s.string(),
  },
  { additionalProperties: s.json() },
);
