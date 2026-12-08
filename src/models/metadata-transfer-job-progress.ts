import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataTransferJobProgress = {
  /** The total count. [of what] */
  totalCount?: number;
  /** The succeeded count. */
  succeededCount?: number;
  /** The skipped count. */
  skippedCount?: number;
  /** The failed count. */
  failedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataTransferJobProgressSchema: Schema<MetadataTransferJobProgress> =
  s.object<MetadataTransferJobProgress>(
    {
      totalCount: s.optional(s.int()),
      succeededCount: s.optional(s.int()),
      skippedCount: s.optional(s.int()),
      failedCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
