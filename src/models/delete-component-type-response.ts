import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteComponentTypeResponse = {
  /** The current state of the component type to be deleted. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteComponentTypeResponseSchema: Schema<DeleteComponentTypeResponse> =
  s.object<DeleteComponentTypeResponse>(
    {
      state: s.string(),
    },
    { additionalProperties: s.json() },
  );
