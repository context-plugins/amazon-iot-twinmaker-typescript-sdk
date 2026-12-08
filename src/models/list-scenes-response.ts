import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sceneSummarySchema, type SceneSummary } from "./scene-summary.js";

export type ListScenesResponse = {
  /** A list of objects that contain information about the scenes. */
  sceneSummaries?: SceneSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScenesResponseSchema: Schema<ListScenesResponse> = s.object<ListScenesResponse>(
  {
    sceneSummaries: s.optional(s.array(s.lazy(() => sceneSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
