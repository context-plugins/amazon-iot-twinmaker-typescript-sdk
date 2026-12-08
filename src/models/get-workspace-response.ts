import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkspaceResponse = {
  /** The ID of the workspace. */
  workspaceId: string;
  /** The ARN of the workspace. */
  arn: string;
  /** The description of the workspace. */
  description?: string;
  /** A list of services that are linked to the workspace. */
  linkedServices?: string[];
  /** The ARN of the S3 bucket where resources associated with the workspace are stored. */
  s3Location?: string;
  /** The ARN of the execution role associated with the workspace. */
  role?: string;
  /** The date and time when the workspace was created. */
  creationDateTime: Date;
  /** The date and time when the workspace was last updated. */
  updateDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkspaceResponseSchema: Schema<GetWorkspaceResponse> = s.object<GetWorkspaceResponse>(
  {
    workspaceId: s.string(),
    arn: s.string(),
    description: s.optional(s.string()),
    linkedServices: s.optional(s.array(s.string())),
    s3Location: s.optional(s.string()),
    role: s.optional(s.string()),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
