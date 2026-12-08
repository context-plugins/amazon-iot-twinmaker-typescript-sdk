import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterByEntity = {
  /** The entity Id. */
  entityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterByEntitySchema: Schema<FilterByEntity> = s.object<FilterByEntity>(
  {
    entityId: s.string(),
  },
  { additionalProperties: s.json() },
);
