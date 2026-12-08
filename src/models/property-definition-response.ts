import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { dataValueSchema, type DataValue } from "./data-value.js";

export type PropertyDefinitionResponse = {
  dataType: DataType;
  /** A Boolean value that specifies whether the property consists of time series data. */
  isTimeSeries: boolean;
  /** A Boolean value that specifies whether the property is required in an entity. */
  isRequiredInEntity: boolean;
  /** A Boolean value that specifies whether the property ID comes from an external data store. */
  isExternalId: boolean;
  /** A Boolean value that specifies whether the property is stored externally. */
  isStoredExternally: boolean;
  /**
   * A Boolean value that specifies whether the property definition is imported from an external
   * data store.
   */
  isImported: boolean;
  /** A Boolean value that specifies whether the property definition can be updated. */
  isFinal: boolean;
  /**
   * A Boolean value that specifies whether the property definition is inherited from a parent
   * entity.
   */
  isInherited: boolean;
  defaultValue?: DataValue;
  /** A mapping that specifies configuration information about the property. */
  configuration?: Record<string, string>;
  /** A friendly name for the property. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyDefinitionResponseSchema: Schema<PropertyDefinitionResponse> =
  s.object<PropertyDefinitionResponse>(
    {
      dataType: dataTypeSchema,
      isTimeSeries: s.boolean(),
      isRequiredInEntity: s.boolean(),
      isExternalId: s.boolean(),
      isStoredExternally: s.boolean(),
      isImported: s.boolean(),
      isFinal: s.boolean(),
      isInherited: s.boolean(),
      defaultValue: s.optional(s.lazy(() => dataValueSchema)),
      configuration: s.optional(s.record(s.string(), s.string())),
      displayName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
