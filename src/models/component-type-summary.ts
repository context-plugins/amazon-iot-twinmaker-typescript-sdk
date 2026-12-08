import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ComponentTypeSummary = {
  /** The ARN of the component type. */
  arn: string;
  /** The ID of the component type. */
  componentTypeId: string;
  /** The date and time when the component type was created. */
  creationDateTime: Date;
  /** The date and time when the component type was last updated. */
  updateDateTime: Date;
  /** The description of the component type. */
  description?: string;
  status?: Status;
  /** The component type name. */
  componentTypeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const componentTypeSummarySchema: Schema<ComponentTypeSummary> = s.object<ComponentTypeSummary>(
  {
    arn: s.string(),
    componentTypeId: s.string(),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    componentTypeName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
