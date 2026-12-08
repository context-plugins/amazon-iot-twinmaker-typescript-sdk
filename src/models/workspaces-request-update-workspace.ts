import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesRequestUpdateWorkspace = {
  /** The description of the workspace. */
  description?: string;
  /** The ARN of the execution role associated with the workspace. */
  role?: string;
  /** The ARN of the S3 bucket where resources associated with the workspace are stored. */
  s3Location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestUpdateWorkspaceSchema: Schema<WorkspacesRequestUpdateWorkspace> =
  s.object<WorkspacesRequestUpdateWorkspace>(
    {
      description: s.optional(s.string()),
      role: s.optional(s.string()),
      s3Location: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
