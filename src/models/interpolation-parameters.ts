import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InterpolationParameters = {
  /** The interpolation type. */
  interpolationType?: string;
  /** The interpolation time interval in seconds. */
  intervalInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interpolationParametersSchema: Schema<InterpolationParameters> =
  s.object<InterpolationParameters>(
    {
      interpolationType: s.optional(s.string()),
      intervalInSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
