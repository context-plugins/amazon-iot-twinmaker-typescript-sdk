import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sceneErrorSchema, type SceneError } from "./scene-error.js";

export type GetSceneResponse = {
  /** The ID of the workspace that contains the scene. */
  workspaceId: string;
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
  /** The description of the scene. */
  description?: string;
  /** A list of capabilities that the scene uses to render. */
  capabilities?: string[];
  /** The response metadata. */
  sceneMetadata?: Record<string, string>;
  /** The generated scene metadata. */
  generatedSceneMetadata?: Record<string, string>;
  error?: SceneError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSceneResponseSchema: Schema<GetSceneResponse> = s.object<GetSceneResponse>(
  {
    workspaceId: s.string(),
    sceneId: s.string(),
    contentLocation: s.string(),
    arn: s.string(),
    creationDateTime: s.dateTime(),
    updateDateTime: s.dateTime(),
    description: s.optional(s.string()),
    capabilities: s.optional(s.array(s.string())),
    sceneMetadata: s.optional(s.record(s.string(), s.string())),
    generatedSceneMetadata: s.optional(s.record(s.string(), s.string())),
    error: s.optional(s.lazy(() => sceneErrorSchema)),
  },
  { additionalProperties: s.json() },
);
