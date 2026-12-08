import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaFunctionSchema, type LambdaFunction } from "./lambda-function.js";

export type DataConnector = {
  lambda?: LambdaFunction;
  /** A Boolean value that specifies whether the data connector is native to IoT TwinMaker. */
  isNative?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataConnectorSchema: Schema<DataConnector> = s.object<DataConnector>(
  {
    lambda: s.optional(s.lazy(() => lambdaFunctionSchema)),
    isNative: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
