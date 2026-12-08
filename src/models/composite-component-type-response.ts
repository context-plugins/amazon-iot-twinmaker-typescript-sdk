import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompositeComponentTypeResponse = {
  /** This is the componentTypeId that this compositeComponentType refers to. */
  componentTypeId?: string;
  /** This boolean indicates whether this compositeComponentType is inherited from its parent. */
  isInherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeComponentTypeResponseSchema: Schema<CompositeComponentTypeResponse> =
  s.object<CompositeComponentTypeResponse>(
    {
      componentTypeId: s.optional(s.string()),
      isInherited: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
