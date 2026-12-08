import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequest = {
  /** The ARN of the resource. */
  resourceArn: string;
  /** Metadata to add to this resource. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    resourceArn: s.string(),
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      resourceArn: "resourceARN",
    },
  },
  { additionalProperties: s.json() },
);
