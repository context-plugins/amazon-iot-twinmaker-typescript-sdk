import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositeComponentTypeRequestSchema,
  type CompositeComponentTypeRequest,
} from "./composite-component-type-request.js";
import { functionRequestSchema, type FunctionRequest } from "./function-request.js";
import {
  propertyDefinitionRequestSchema,
  type PropertyDefinitionRequest,
} from "./property-definition-request.js";
import { propertyGroupRequestSchema, type PropertyGroupRequest } from "./property-group-request.js";

export type WorkspacesComponentTypesRequest = {
  /**
   * A Boolean value that specifies whether an entity can have more than one component of this type.
   */
  isSingleton?: boolean;
  /** The description of the component type. */
  description?: string;
  /**
   * An object that maps strings to the property definitions in the component type. Each string in
   * the mapping must be unique to this object.
   */
  propertyDefinitions?: Record<string, PropertyDefinitionRequest>;
  /** Specifies the parent component type to extend. */
  extendsFrom?: string[];
  /**
   * An object that maps strings to the functions in the component type. Each string in the mapping
   * must be unique to this object.
   */
  functions?: Record<string, FunctionRequest>;
  /** Metadata that you can use to manage the component type. */
  tags?: Record<string, string>;
  propertyGroups?: Record<string, PropertyGroupRequest>;
  /** A friendly name for the component type. */
  componentTypeName?: string;
  /**
   * This is an object that maps strings to compositeComponentTypes of the componentType.
   * CompositeComponentType is referenced by componentTypeId.
   */
  compositeComponentTypes?: Record<string, CompositeComponentTypeRequest>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesComponentTypesRequestSchema: Schema<WorkspacesComponentTypesRequest> =
  s.object<WorkspacesComponentTypesRequest>(
    {
      isSingleton: s.optional(s.boolean()),
      description: s.optional(s.string()),
      propertyDefinitions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => propertyDefinitionRequestSchema),
        ),
      ),
      extendsFrom: s.optional(s.array(s.string())),
      functions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => functionRequestSchema),
        ),
      ),
      tags: s.optional(s.record(s.string(), s.string())),
      propertyGroups: s.optional(
        s.record(
          s.string(),
          s.lazy(() => propertyGroupRequestSchema),
        ),
      ),
      componentTypeName: s.optional(s.string()),
      compositeComponentTypes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => compositeComponentTypeRequestSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
