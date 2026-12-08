import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3SourceConfiguration = {
  /** The S3 destination source configuration location. */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3SourceConfigurationSchema: Schema<S3SourceConfiguration> = s.object<S3SourceConfiguration>(
  {
    location: s.string(),
  },
  { additionalProperties: s.json() },
);
