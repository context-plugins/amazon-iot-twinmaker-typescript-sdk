import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkspaceResponse = {
  /** The string that specifies the delete result for the workspace. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkspaceResponseSchema: Schema<DeleteWorkspaceResponse> =
  s.object<DeleteWorkspaceResponse>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
