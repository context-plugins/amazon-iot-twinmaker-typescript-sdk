import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntityPropertyReference = {
  /** The name of the component. */
  componentName?: string;
  /**
   * This string specifies the path to the composite component, starting from the top-level
   * component.
   */
  componentPath?: string;
  /**
   * A mapping of external IDs to property names. External IDs uniquely identify properties from
   * external data stores.
   */
  externalIdProperty?: Record<string, string>;
  /** The ID of the entity. */
  entityId?: string;
  /** The name of the property. */
  propertyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityPropertyReferenceSchema: Schema<EntityPropertyReference> =
  s.object<EntityPropertyReference>(
    {
      componentName: s.optional(s.string()),
      componentPath: s.optional(s.string()),
      externalIdProperty: s.optional(s.record(s.string(), s.string())),
      entityId: s.optional(s.string()),
      propertyName: s.string(),
    },
    { additionalProperties: s.json() },
  );
