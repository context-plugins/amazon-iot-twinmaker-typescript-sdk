import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateComponentTypeResponse = {
  /** The ID of the workspace that contains the component type. */
  workspaceId: string;
  /** The ARN of the component type. */
  arn: string;
  /** The ID of the component type. */
  componentTypeId: string;
  /** The current state of the component type. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateComponentTypeResponseSchema: Schema<UpdateComponentTypeResponse> =
  s.object<UpdateComponentTypeResponse>(
    {
      workspaceId: s.string(),
      arn: s.string(),
      componentTypeId: s.string(),
      state: s.string(),
    },
    { additionalProperties: s.json() },
  );
