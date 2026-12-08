import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColumnDescription = {
  /** The name of the column description. */
  name?: string;
  /** The type of the column description. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnDescriptionSchema: Schema<ColumnDescription> = s.object<ColumnDescription>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
