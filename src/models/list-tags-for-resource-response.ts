import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceResponse = {
  /** Metadata that you can use to manage a resource. */
  tags?: Record<string, string>;
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
