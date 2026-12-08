import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ListComponentTypesFilter = {
  /** The component type that the component types in the list extend. */
  extendsFrom?: string;
  /** The namespace to which the component types in the list belong. */
  namespace?: string;
  /** A Boolean value that specifies whether the component types in the list are abstract. */
  isAbstract?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComponentTypesFilterSchema: Schema<ListComponentTypesFilter> =
  s.object<ListComponentTypesFilter>(
    {
      extendsFrom: s.optional(s.string()),
      namespace: s.optional(s.string()),
      isAbstract: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
