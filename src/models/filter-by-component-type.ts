import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterByComponentType = {
  /** The component type Id. */
  componentTypeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterByComponentTypeSchema: Schema<FilterByComponentType> = s.object<FilterByComponentType>(
  {
    componentTypeId: s.string(),
  },
  { additionalProperties: s.json() },
);
