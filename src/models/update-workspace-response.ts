import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateWorkspaceResponse = {
  /** The date and time of the current update. */
  updateDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkspaceResponseSchema: Schema<UpdateWorkspaceResponse> =
  s.object<UpdateWorkspaceResponse>(
    {
      updateDateTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
