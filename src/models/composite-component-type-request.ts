import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompositeComponentTypeRequest = {
  /** This is the componentTypeId that the compositeComponentType refers to. */
  componentTypeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeComponentTypeRequestSchema: Schema<CompositeComponentTypeRequest> =
  s.object<CompositeComponentTypeRequest>(
    {
      componentTypeId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
