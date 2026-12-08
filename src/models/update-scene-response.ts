import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSceneResponse = {
  /** The date and time when the scene was last updated. */
  updateDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSceneResponseSchema: Schema<UpdateSceneResponse> = s.object<UpdateSceneResponse>(
  {
    updateDateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
