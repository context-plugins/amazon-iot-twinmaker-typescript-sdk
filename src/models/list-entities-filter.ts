import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ListEntitiesFilter = {
  /** The parent of the entities in the list. */
  parentEntityId?: string;
  /** The ID of the component type in the entities in the list. */
  componentTypeId?: string;
  /**
   * The external-Id property of a component. The external-Id property is the primary key of an
   * external storage system.
   */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntitiesFilterSchema: Schema<ListEntitiesFilter> = s.object<ListEntitiesFilter>(
  {
    parentEntityId: s.optional(s.string()),
    componentTypeId: s.optional(s.string()),
    externalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
