import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSceneResponse = {
  /** The ARN of the scene. */
  arn: string;
  /** The date and time when the scene was created. */
  creationDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSceneResponseSchema: Schema<CreateSceneResponse> = s.object<CreateSceneResponse>(
  {
    arn: s.string(),
    creationDateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
