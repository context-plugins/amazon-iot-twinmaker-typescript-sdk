import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";
import {
  propertyDefinitionRequestSchema,
  type PropertyDefinitionRequest,
} from "./property-definition-request.js";

export type PropertyRequest = {
  definition?: PropertyDefinitionRequest;
  value?: DataValue;
  /** The update type of the update property request. */
  updateType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyRequestSchema: Schema<PropertyRequest> = s.object<PropertyRequest>(
  {
    definition: s.optional(s.lazy(() => propertyDefinitionRequestSchema)),
    value: s.optional(s.lazy(() => dataValueSchema)),
    updateType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
