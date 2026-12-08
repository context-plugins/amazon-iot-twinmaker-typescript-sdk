import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesRequest = {
  /** The description of the workspace. */
  description?: string;
  /** The ARN of the S3 bucket where resources associated with the workspace are stored. */
  s3Location?: string;
  /** The ARN of the execution role associated with the workspace. */
  role?: string;
  /** Metadata that you can use to manage the workspace */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestSchema: Schema<WorkspacesRequest> = s.object<WorkspacesRequest>(
  {
    description: s.optional(s.string()),
    s3Location: s.optional(s.string()),
    role: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
