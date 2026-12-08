import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValueEntrySchema, type PropertyValueEntry } from "./property-value-entry.js";

export type WorkspacesEntityPropertiesRequest = {
  /**
   * An object that maps strings to the property value entries to set. Each string in the mapping
   * must be unique to this object.
   */
  entries: PropertyValueEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesEntityPropertiesRequestSchema: Schema<WorkspacesEntityPropertiesRequest> =
  s.object<WorkspacesEntityPropertiesRequest>(
    {
      entries: s.array(s.lazy(() => propertyValueEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
