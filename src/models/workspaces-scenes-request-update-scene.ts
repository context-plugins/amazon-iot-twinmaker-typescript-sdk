import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesScenesRequestUpdateScene = {
  /** The relative path that specifies the location of the content definition file. */
  contentLocation?: string;
  /** The description of this scene. */
  description?: string;
  /** A list of capabilities that the scene uses to render. */
  capabilities?: string[];
  /** The scene metadata. */
  sceneMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesScenesRequestUpdateSceneSchema: Schema<WorkspacesScenesRequestUpdateScene> =
  s.object<WorkspacesScenesRequestUpdateScene>(
    {
      contentLocation: s.optional(s.string()),
      description: s.optional(s.string()),
      capabilities: s.optional(s.array(s.string())),
      sceneMetadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
