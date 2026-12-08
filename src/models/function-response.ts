import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataConnectorSchema, type DataConnector } from "./data-connector.js";

export type FunctionResponse = {
  /** The required properties of the function. */
  requiredProperties?: string[];
  /** The scope of the function. */
  scope?: string;
  implementedBy?: DataConnector;
  /** Indicates whether this function is inherited. */
  isInherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionResponseSchema: Schema<FunctionResponse> = s.object<FunctionResponse>(
  {
    requiredProperties: s.optional(s.array(s.string())),
    scope: s.optional(s.string()),
    implementedBy: s.optional(s.lazy(() => dataConnectorSchema)),
    isInherited: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
