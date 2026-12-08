import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { dataValueSchema, type DataValue } from "./data-value.js";

export type PropertyDefinitionRequest = {
  dataType?: DataType;
  /** A Boolean value that specifies whether the property is required. */
  isRequiredInEntity?: boolean;
  /** A Boolean value that specifies whether the property ID comes from an external data store. */
  isExternalId?: boolean;
  /** A Boolean value that specifies whether the property is stored externally. */
  isStoredExternally?: boolean;
  /** A Boolean value that specifies whether the property consists of time series data. */
  isTimeSeries?: boolean;
  defaultValue?: DataValue;
  /**
   * A mapping that specifies configuration information about the property. Use this field to
   * specify information that you read from and write to an external source.
   */
  configuration?: Record<string, string>;
  /** A friendly name for the property. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyDefinitionRequestSchema: Schema<PropertyDefinitionRequest> =
  s.object<PropertyDefinitionRequest>(
    {
      dataType: s.optional(s.lazy(() => dataTypeSchema)),
      isRequiredInEntity: s.optional(s.boolean()),
      isExternalId: s.optional(s.boolean()),
      isStoredExternally: s.optional(s.boolean()),
      isTimeSeries: s.optional(s.boolean()),
      defaultValue: s.optional(s.lazy(() => dataValueSchema)),
      configuration: s.optional(s.record(s.string(), s.string())),
      displayName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
