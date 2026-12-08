import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DestinationConfiguration = {
  /** The S3 destination configuration location. */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationConfigurationSchema: Schema<S3DestinationConfiguration> =
  s.object<S3DestinationConfiguration>(
    {
      location: s.string(),
    },
    { additionalProperties: s.json() },
  );
