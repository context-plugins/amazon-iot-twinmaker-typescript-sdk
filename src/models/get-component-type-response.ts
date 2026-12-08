import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositeComponentTypeResponseSchema,
  type CompositeComponentTypeResponse,
} from "./composite-component-type-response.js";
import { functionResponseSchema, type FunctionResponse } from "./function-response.js";
import {
  propertyDefinitionResponseSchema,
  type PropertyDefinitionResponse,
} from "./property-definition-response.js";
import { propertyGroupResponseSchema, type PropertyGroupResponse } from "./property-group-response.js";
import { statusSchema, type Status } from "./status.js";

export type GetComponentTypeResponse = {
  /** The ID of the workspace that contains the component type. */
  workspaceId: string;
  /**
   * A Boolean value that specifies whether an entity can have more than one component of this type.
   */
  isSingleton?: boolean;
  /** The ID of the component type. */
  componentTypeId: string;
  /** The description of the component type. */
  description?: string;
  /**
   * An object that maps strings to the property definitions in the component type. Each string in
   * the mapping must be unique to this object.
   */
  propertyDefinitions?: Record<string, PropertyDefinitionResponse>;
  /** The name of the parent component type that this component type extends. */
  extendsFrom?: string[];
  /**
   * An object that maps strings to the functions in the component type. Each string in the mapping
   * must be unique to this object.
   */
  functions?: Record<string, FunctionResponse>;
  /** The date and time when the component type was created. */
  creationDateTime: Date;
  /** The date and time when the component was last updated. */
  updateDateTime: Date;
  /** The ARN of the component type. */
  arn: string;
  /** A Boolean value that specifies whether the component type is abstract. */
  isAbstract?: boolean;
  /**
   * A Boolean value that specifies whether the component type has a schema initializer and that the
   * schema initializer has run.
   */
  isSchemaInitialized?: boolean;
  status?: Status;
  /**
   * The maximum number of results to return at one time. The default is 25. Valid Range: Minimum
   * value of 1. Maximum value of 250.
   */
  propertyGroups?: Record<string, PropertyGroupResponse>;
  /** The syncSource of the SyncJob, if this entity was created by a SyncJob. */
  syncSource?: string;
  /** The component type name. */
  componentTypeName?: string;
  /**
   * This is an object that maps strings to compositeComponentTypes of the componentType.
   * CompositeComponentType is referenced by componentTypeId.
   */
  compositeComponentTypes?: Record<string, CompositeComponentTypeResponse>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComponentTypeResponseSchema: Schema<GetComponentTypeResponse> =
  s.object<GetComponentTypeResponse>(
    {
      workspaceId: s.string(),
      isSingleton: s.optional(s.boolean()),
      componentTypeId: s.string(),
      description: s.optional(s.string()),
      propertyDefinitions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => propertyDefinitionResponseSchema),
        ),
      ),
      extendsFrom: s.optional(s.array(s.string())),
      functions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => functionResponseSchema),
        ),
      ),
      creationDateTime: s.dateTime(),
      updateDateTime: s.dateTime(),
      arn: s.string(),
      isAbstract: s.optional(s.boolean()),
      isSchemaInitialized: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusSchema)),
      propertyGroups: s.optional(
        s.record(
          s.string(),
          s.lazy(() => propertyGroupResponseSchema),
        ),
      ),
      syncSource: s.optional(s.string()),
      componentTypeName: s.optional(s.string()),
      compositeComponentTypes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => compositeComponentTypeResponseSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
