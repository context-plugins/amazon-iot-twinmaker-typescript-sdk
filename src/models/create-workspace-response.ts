import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkspaceResponse = {
  /** The ARN of the workspace. */
  arn: string;
  /** The date and time when the workspace was created. */
  creationDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceResponseSchema: Schema<CreateWorkspaceResponse> =
  s.object<CreateWorkspaceResponse>(
    {
      arn: s.string(),
      creationDateTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
