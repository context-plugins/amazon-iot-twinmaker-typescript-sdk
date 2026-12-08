import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SceneSummary = {
  /** The ID of the scene. */
  sceneId: string;
  /** The relative path that specifies the location of the content definition file. */
  contentLocation: string;
  /** The ARN of the scene. */
  arn: string;
  /** The date and time when the scene was created. */
  creationDateTime: Date;
  /** The date and time when the scene was last updated. */
  updateDateTime: Date;
  /** The scene description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sceneSummarySchema: Schema<SceneSummary> = s.object<SceneSummary>(
  {
    sceneId: s.string(),
    contentLocation: s.string(),
    arn: s.string(),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
