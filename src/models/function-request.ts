import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataConnectorSchema, type DataConnector } from "./data-connector.js";

export type FunctionRequest = {
  /** The required properties of the function. */
  requiredProperties?: string[];
  /** The scope of the function. */
  scope?: string;
  implementedBy?: DataConnector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionRequestSchema: Schema<FunctionRequest> = s.object<FunctionRequest>(
  {
    requiredProperties: s.optional(s.array(s.string())),
    scope: s.optional(s.string()),
    implementedBy: s.optional(s.lazy(() => dataConnectorSchema)),
  },
  { additionalProperties: s.json() },
);
