import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaFunction = {
  /** The ARN of the Lambda function. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionSchema: Schema<LambdaFunction> = s.object<LambdaFunction>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
