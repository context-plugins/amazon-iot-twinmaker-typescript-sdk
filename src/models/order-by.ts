import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrderBy = {
  /** The set order that filters results. */
  order?: string;
  /** The property name. */
  propertyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderBySchema: Schema<OrderBy> = s.object<OrderBy>(
  {
    order: s.optional(s.string()),
    propertyName: s.string(),
  },
  { additionalProperties: s.json() },
);
