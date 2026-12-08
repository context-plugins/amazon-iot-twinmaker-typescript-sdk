import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEntityResponse = {
  /** The current state of the deleted entity. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEntityResponseSchema: Schema<DeleteEntityResponse> = s.object<DeleteEntityResponse>(
  {
    state: s.string(),
  },
  { additionalProperties: s.json() },
);
