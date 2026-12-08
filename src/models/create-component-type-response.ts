import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateComponentTypeResponse = {
  /** The ARN of the component type. */
  arn: string;
  /** The date and time when the entity was created. */
  creationDateTime: Date;
  /** The current state of the component type. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComponentTypeResponseSchema: Schema<CreateComponentTypeResponse> =
  s.object<CreateComponentTypeResponse>(
    {
      arn: s.string(),
      creationDateTime: s.dateTime(),
      state: s.string(),
    },
    { additionalProperties: s.json() },
  );
