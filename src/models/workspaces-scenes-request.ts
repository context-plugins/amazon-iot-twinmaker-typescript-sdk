import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesScenesRequest = {
  /** The ID of the scene. */
  sceneId: string;
  /** The relative path that specifies the location of the content definition file. */
  contentLocation: string;
  /** The description for this scene. */
  description?: string;
  /** A list of capabilities that the scene uses to render itself. */
  capabilities?: string[];
  /** Metadata that you can use to manage the scene. */
  tags?: Record<string, string>;
  /** The request metadata. */
  sceneMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesScenesRequestSchema: Schema<WorkspacesScenesRequest> =
  s.object<WorkspacesScenesRequest>(
    {
      sceneId: s.string(),
      contentLocation: s.string(),
      description: s.optional(s.string()),
      capabilities: s.optional(s.array(s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
      sceneMetadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
