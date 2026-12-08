import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  batchPutPropertyValuesResponseSchema,
  type BatchPutPropertyValuesResponse,
} from "../models/batch-put-property-values-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectorFailureExceptionSchema,
  type ConnectorFailureException,
} from "../models/connector-failure-exception.js";
import {
  createComponentTypeResponseSchema,
  type CreateComponentTypeResponse,
} from "../models/create-component-type-response.js";
import { createEntityResponseSchema, type CreateEntityResponse } from "../models/create-entity-response.js";
import { createSceneResponseSchema, type CreateSceneResponse } from "../models/create-scene-response.js";
import {
  createSyncJobResponseSchema,
  type CreateSyncJobResponse,
} from "../models/create-sync-job-response.js";
import {
  createWorkspaceResponseSchema,
  type CreateWorkspaceResponse,
} from "../models/create-workspace-response.js";
import {
  deleteComponentTypeResponseSchema,
  type DeleteComponentTypeResponse,
} from "../models/delete-component-type-response.js";
import { deleteEntityResponseSchema, type DeleteEntityResponse } from "../models/delete-entity-response.js";
import {
  deleteSyncJobResponseSchema,
  type DeleteSyncJobResponse,
} from "../models/delete-sync-job-response.js";
import {
  deleteWorkspaceResponseSchema,
  type DeleteWorkspaceResponse,
} from "../models/delete-workspace-response.js";
import {
  getComponentTypeResponseSchema,
  type GetComponentTypeResponse,
} from "../models/get-component-type-response.js";
import { getEntityResponseSchema, type GetEntityResponse } from "../models/get-entity-response.js";
import {
  getPropertyValueHistoryResponseSchema,
  type GetPropertyValueHistoryResponse,
} from "../models/get-property-value-history-response.js";
import {
  getPropertyValueResponseSchema,
  type GetPropertyValueResponse,
} from "../models/get-property-value-response.js";
import { getSceneResponseSchema, type GetSceneResponse } from "../models/get-scene-response.js";
import { getWorkspaceResponseSchema, type GetWorkspaceResponse } from "../models/get-workspace-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listComponentTypesResponseSchema,
  type ListComponentTypesResponse,
} from "../models/list-component-types-response.js";
import { listEntitiesResponseSchema, type ListEntitiesResponse } from "../models/list-entities-response.js";
import { listScenesResponseSchema, type ListScenesResponse } from "../models/list-scenes-response.js";
import { listSyncJobsResponseSchema, type ListSyncJobsResponse } from "../models/list-sync-jobs-response.js";
import {
  listSyncResourcesResponseSchema,
  type ListSyncResourcesResponse,
} from "../models/list-sync-resources-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateComponentTypeResponseSchema,
  type UpdateComponentTypeResponse,
} from "../models/update-component-type-response.js";
import { updateEntityResponseSchema, type UpdateEntityResponse } from "../models/update-entity-response.js";
import { updateSceneResponseSchema, type UpdateSceneResponse } from "../models/update-scene-response.js";
import {
  updateWorkspaceResponseSchema,
  type UpdateWorkspaceResponse,
} from "../models/update-workspace-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workspacesComponentTypesListRequestSchema,
  type WorkspacesComponentTypesListRequest,
} from "../models/workspaces-component-types-list-request.js";
import {
  workspacesComponentTypesRequestUpdateComponentTypeSchema,
  type WorkspacesComponentTypesRequestUpdateComponentType,
} from "../models/workspaces-component-types-request-update-component-type.js";
import {
  workspacesComponentTypesRequestSchema,
  type WorkspacesComponentTypesRequest,
} from "../models/workspaces-component-types-request.js";
import {
  workspacesEntitiesListRequestSchema,
  type WorkspacesEntitiesListRequest,
} from "../models/workspaces-entities-list-request.js";
import {
  workspacesEntitiesRequestUpdateEntitySchema,
  type WorkspacesEntitiesRequestUpdateEntity,
} from "../models/workspaces-entities-request-update-entity.js";
import {
  workspacesEntitiesRequestSchema,
  type WorkspacesEntitiesRequest,
} from "../models/workspaces-entities-request.js";
import {
  workspacesEntityPropertiesHistoryRequestSchema,
  type WorkspacesEntityPropertiesHistoryRequest,
} from "../models/workspaces-entity-properties-history-request.js";
import {
  workspacesEntityPropertiesRequestSchema,
  type WorkspacesEntityPropertiesRequest,
} from "../models/workspaces-entity-properties-request.js";
import {
  workspacesEntityPropertiesValueRequestSchema,
  type WorkspacesEntityPropertiesValueRequest,
} from "../models/workspaces-entity-properties-value-request.js";
import {
  workspacesRequestUpdateWorkspaceSchema,
  type WorkspacesRequestUpdateWorkspace,
} from "../models/workspaces-request-update-workspace.js";
import { workspacesRequestSchema, type WorkspacesRequest } from "../models/workspaces-request.js";
import {
  workspacesScenesListRequestSchema,
  type WorkspacesScenesListRequest,
} from "../models/workspaces-scenes-list-request.js";
import {
  workspacesScenesRequestUpdateSceneSchema,
  type WorkspacesScenesRequestUpdateScene,
} from "../models/workspaces-scenes-request-update-scene.js";
import {
  workspacesScenesRequestSchema,
  type WorkspacesScenesRequest,
} from "../models/workspaces-scenes-request.js";
import {
  workspacesSyncJobsListRequestSchema,
  type WorkspacesSyncJobsListRequest,
} from "../models/workspaces-sync-jobs-list-request.js";
import {
  workspacesSyncJobsRequestSchema,
  type WorkspacesSyncJobsRequest,
} from "../models/workspaces-sync-jobs-request.js";
import {
  workspacesSyncJobsResourcesListRequestSchema,
  type WorkspacesSyncJobsResourcesListRequest,
} from "../models/workspaces-sync-jobs-resources-list-request.js";
import type { Servers } from "../servers.js";

export class Workspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Put Property Values
   *
   * @remarks
   * Sets values for multiple time series properties.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.BatchPutPropertyValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchPutPropertyValues(
    request: Workspaces.BatchPutPropertyValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutPropertyValuesResponse, Workspaces.BatchPutPropertyValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entity-properties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntityPropertiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutPropertyValuesResponseSchema },
        errorFactory: Workspaces.BatchPutPropertyValuesError,
      },
      options,
    );
  }

  /**
   * Create Component Type
   *
   * @remarks
   * Creates a component type.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateComponentTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createComponentType(
    request: Workspaces.CreateComponentTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateComponentTypeResponse, Workspaces.CreateComponentTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/component-types/{componentTypeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "componentTypeId", value: request.componentTypeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesComponentTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createComponentTypeResponseSchema },
        errorFactory: Workspaces.CreateComponentTypeError,
      },
      options,
    );
  }

  /**
   * Create Entity
   *
   * @remarks
   * Creates an entity.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateEntityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEntity(
    request: Workspaces.CreateEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEntityResponse, Workspaces.CreateEntityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntitiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEntityResponseSchema },
        errorFactory: Workspaces.CreateEntityError,
      },
      options,
    );
  }

  /**
   * Create Scene
   *
   * @remarks
   * Creates a scene.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateSceneError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createScene(
    request: Workspaces.CreateSceneRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSceneResponse, Workspaces.CreateSceneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/scenes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesScenesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSceneResponseSchema },
        errorFactory: Workspaces.CreateSceneError,
      },
      options,
    );
  }

  /**
   * Create Sync Job
   *
   * @remarks
   * This action creates a SyncJob.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateSyncJob2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSyncJob2(
    request: Workspaces.CreateSyncJob2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateSyncJobResponse, Workspaces.CreateSyncJob2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/sync-jobs/{syncSource}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "syncSource", value: request.syncSource, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesSyncJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSyncJobResponseSchema },
        errorFactory: Workspaces.CreateSyncJob2Error,
      },
      options,
    );
  }

  /**
   * Create Workspace
   *
   * @remarks
   * Creates a workplace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspace(
    request: Workspaces.CreateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceResponse, Workspaces.CreateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceResponseSchema },
        errorFactory: Workspaces.CreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete Component Type
   *
   * @remarks
   * Deletes a component type.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteComponentTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteComponentType(
    request: Workspaces.DeleteComponentTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteComponentTypeResponse, Workspaces.DeleteComponentTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/component-types/{componentTypeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "componentTypeId", value: request.componentTypeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteComponentTypeResponseSchema },
        errorFactory: Workspaces.DeleteComponentTypeError,
      },
      options,
    );
  }

  /**
   * Delete Entity
   *
   * @remarks
   * Deletes an entity.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteEntityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEntity(
    request: Workspaces.DeleteEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteEntityResponse, Workspaces.DeleteEntityError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities/{entityId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "entityId", value: request.entityId, schema: s.string() },
        ],
        query: [{ name: "isRecursive", value: request.isRecursive, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteEntityResponseSchema },
        errorFactory: Workspaces.DeleteEntityError,
      },
      options,
    );
  }

  /**
   * Delete Scene
   *
   * @remarks
   * Deletes a scene.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteSceneError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteScene(
    request: Workspaces.DeleteSceneRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Workspaces.DeleteSceneError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/scenes/{sceneId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "sceneId", value: request.sceneId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Workspaces.DeleteSceneError,
      },
      options,
    );
  }

  /**
   * Delete Sync Job
   *
   * @remarks
   * Delete the SyncJob.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteSyncJob2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSyncJob2(
    request: Workspaces.DeleteSyncJob2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteSyncJobResponse, Workspaces.DeleteSyncJob2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/sync-jobs/{syncSource}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "syncSource", value: request.syncSource, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSyncJobResponseSchema },
        errorFactory: Workspaces.DeleteSyncJob2Error,
      },
      options,
    );
  }

  /**
   * Delete Workspace
   *
   * @remarks
   * Deletes a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspace(
    request: Workspaces.DeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceResponseSchema },
        errorFactory: Workspaces.DeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get Component Type
   *
   * @remarks
   * Retrieves information about a component type.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetComponentTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getComponentType(
    request: Workspaces.GetComponentTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetComponentTypeResponse, Workspaces.GetComponentTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/component-types/{componentTypeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "componentTypeId", value: request.componentTypeId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getComponentTypeResponseSchema },
        errorFactory: Workspaces.GetComponentTypeError,
      },
      options,
    );
  }

  /**
   * Get Entity
   *
   * @remarks
   * Retrieves information about an entity.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetEntityError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEntity(
    request: Workspaces.GetEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEntityResponse, Workspaces.GetEntityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities/{entityId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "entityId", value: request.entityId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEntityResponseSchema },
        errorFactory: Workspaces.GetEntityError,
      },
      options,
    );
  }

  /**
   * Get Property Value
   *
   * @remarks
   * Gets the property values for a component, component type, entity, or workspace. You must
   * specify a value for either componentName, componentTypeId, entityId, or workspaceId.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetPropertyValueError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPropertyValue(
    request: Workspaces.GetPropertyValueRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPropertyValueResponse, Workspaces.GetPropertyValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entity-properties/value"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntityPropertiesValueRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPropertyValueResponseSchema },
        errorFactory: Workspaces.GetPropertyValueError,
      },
      options,
    );
  }

  /**
   * Get Property Value History
   *
   * @remarks
   * Retrieves information about the history of a time series property value for a component,
   * component type, entity, or workspace. You must specify a value for workspaceId. For
   * entity-specific queries, specify values for componentName and entityId. For cross-entity
   * quries, specify a value for componentTypeId.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetPropertyValueHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPropertyValueHistory(
    request: Workspaces.GetPropertyValueHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPropertyValueHistoryResponse, Workspaces.GetPropertyValueHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entity-properties/history"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntityPropertiesHistoryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPropertyValueHistoryResponseSchema },
        errorFactory: Workspaces.GetPropertyValueHistoryError,
      },
      options,
    );
  }

  /**
   * Get Scene
   *
   * @remarks
   * Retrieves information about a scene.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetSceneError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getScene(
    request: Workspaces.GetSceneRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSceneResponse, Workspaces.GetSceneError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/scenes/{sceneId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "sceneId", value: request.sceneId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSceneResponseSchema },
        errorFactory: Workspaces.GetSceneError,
      },
      options,
    );
  }

  /**
   * Get Workspace
   *
   * @remarks
   * Retrieves information about a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.GetWorkspaceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorkspace(
    request: Workspaces.GetWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkspaceResponse, Workspaces.GetWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkspaceResponseSchema },
        errorFactory: Workspaces.GetWorkspaceError,
      },
      options,
    );
  }

  /**
   * List Component Types
   *
   * @remarks
   * Lists all component types in a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListComponentTypesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponentTypes(
    request: Workspaces.ListComponentTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListComponentTypesResponse, Workspaces.ListComponentTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/component-types-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesComponentTypesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listComponentTypesResponseSchema },
        errorFactory: Workspaces.ListComponentTypesError,
      },
      options,
    );
  }

  /**
   * List Entities
   *
   * @remarks
   * Lists all entities in a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListEntitiesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntities(
    request: Workspaces.ListEntitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEntitiesResponse, Workspaces.ListEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntitiesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEntitiesResponseSchema },
        errorFactory: Workspaces.ListEntitiesError,
      },
      options,
    );
  }

  /**
   * List Scenes
   *
   * @remarks
   * Lists all scenes in a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListScenesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listScenes(
    request: Workspaces.ListScenesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListScenesResponse, Workspaces.ListScenesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/scenes-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesScenesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listScenesResponseSchema },
        errorFactory: Workspaces.ListScenesError,
      },
      options,
    );
  }

  /**
   * List Sync Jobs
   *
   * @remarks
   * List all SyncJobs.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListSyncJobsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSyncJobs(
    request: Workspaces.ListSyncJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSyncJobsResponse, Workspaces.ListSyncJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/sync-jobs-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesSyncJobsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSyncJobsResponseSchema },
        errorFactory: Workspaces.ListSyncJobsError,
      },
      options,
    );
  }

  /**
   * List Sync Resources
   *
   * @remarks
   * Lists the sync resources.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListSyncResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSyncResources(
    request: Workspaces.ListSyncResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSyncResourcesResponse, Workspaces.ListSyncResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/sync-jobs/{syncSource}/resources-list"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "syncSource", value: request.syncSource, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesSyncJobsResourcesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSyncResourcesResponseSchema },
        errorFactory: Workspaces.ListSyncResourcesError,
      },
      options,
    );
  }

  /**
   * Update Component Type
   *
   * @remarks
   * Updates information in a component type.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateComponentTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateComponentType(
    request: Workspaces.UpdateComponentTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateComponentTypeResponse, Workspaces.UpdateComponentTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/component-types/{componentTypeId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "componentTypeId", value: request.componentTypeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesComponentTypesRequestUpdateComponentTypeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateComponentTypeResponseSchema },
        errorFactory: Workspaces.UpdateComponentTypeError,
      },
      options,
    );
  }

  /**
   * Update Entity
   *
   * @remarks
   * Updates an entity.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateEntityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEntity(
    request: Workspaces.UpdateEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEntityResponse, Workspaces.UpdateEntityError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities/{entityId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "entityId", value: request.entityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEntitiesRequestUpdateEntitySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEntityResponseSchema },
        errorFactory: Workspaces.UpdateEntityError,
      },
      options,
    );
  }

  /**
   * Update Scene
   *
   * @remarks
   * Updates a scene.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateSceneError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateScene(
    request: Workspaces.UpdateSceneRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSceneResponse, Workspaces.UpdateSceneError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/scenes/{sceneId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "sceneId", value: request.sceneId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesScenesRequestUpdateSceneSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSceneResponseSchema },
        errorFactory: Workspaces.UpdateSceneError,
      },
      options,
    );
  }

  /**
   * Update Workspace
   *
   * @remarks
   * Updates a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkspace(
    request: Workspaces.UpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestUpdateWorkspaceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkspaceResponseSchema },
        errorFactory: Workspaces.UpdateWorkspaceError,
      },
      options,
    );
  }
}

export namespace Workspaces {
  export type BatchPutPropertyValuesRequest = {
    /** The ID of the workspace that contains the properties to set. */
    workspaceId: string;
    body?: WorkspacesEntityPropertiesRequest;
  };

  export class BatchPutPropertyValuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutPropertyValuesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateComponentTypeRequest = {
    /** The ID of the workspace that contains the component type. */
    workspaceId: string;
    /** The ID of the component type. */
    componentTypeId: string;
    body?: WorkspacesComponentTypesRequest;
  };

  export class CreateComponentTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateComponentTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateEntityRequest = {
    /** The ID of the workspace that contains the entity. */
    workspaceId: string;
    body?: WorkspacesEntitiesRequest;
  };

  export class CreateEntityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEntityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateSceneRequest = {
    /** The ID of the workspace that contains the scene. */
    workspaceId: string;
    body?: WorkspacesScenesRequest;
  };

  export class CreateSceneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSceneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateSyncJob2Request = {
    /** The workspace ID. */
    workspaceId: string;
    /** The sync source. Currently the only supported syncSoource is SITEWISE . */
    syncSource: string;
    body?: WorkspacesSyncJobsRequest;
  };

  export class CreateSyncJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSyncJob2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateWorkspaceRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    body?: WorkspacesRequest;
  };

  export class CreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteComponentTypeRequest = {
    /** The ID of the workspace that contains the component type. */
    workspaceId: string;
    /** The ID of the component type to delete. */
    componentTypeId: string;
  };

  export class DeleteComponentTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteComponentTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteEntityRequest = {
    /** The ID of the workspace that contains the entity to delete. */
    workspaceId: string;
    /** The ID of the entity to delete. */
    entityId: string;
    /** A Boolean value that specifies whether the operation deletes child entities. */
    isRecursive?: boolean;
  };

  export class DeleteEntityError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEntityError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteSceneRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    /** The ID of the scene to delete. */
    sceneId: string;
  };

  export class DeleteSceneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSceneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteSyncJob2Request = {
    /** The workspace ID. */
    workspaceId: string;
    /** The sync source. Currently the only supported syncSource is SITEWISE . */
    syncSource: string;
  };

  export class DeleteSyncJob2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSyncJob2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteWorkspaceRequest = {
    /** The ID of the workspace to delete. */
    workspaceId: string;
  };

  export class DeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetComponentTypeRequest = {
    /** The ID of the workspace that contains the component type. */
    workspaceId: string;
    /** The ID of the component type. */
    componentTypeId: string;
  };

  export class GetComponentTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetComponentTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetEntityRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    /** The ID of the entity. */
    entityId: string;
  };

  export class GetEntityError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEntityError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetPropertyValueRequest = {
    /** The ID of the workspace whose values the operation returns. */
    workspaceId: string;
    body?: WorkspacesEntityPropertiesValueRequest;
  };

  export class GetPropertyValueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"connectorFailureException", ConnectorFailureException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPropertyValueError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "connectorFailureException",
        decode: { kind: "json", schema: connectorFailureExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetPropertyValueHistoryRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    body?: WorkspacesEntityPropertiesHistoryRequest;
  };

  export class GetPropertyValueHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"connectorFailureException", ConnectorFailureException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPropertyValueHistoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "connectorFailureException",
        decode: { kind: "json", schema: connectorFailureExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSceneRequest = {
    /** The ID of the workspace that contains the scene. */
    workspaceId: string;
    /** The ID of the scene. */
    sceneId: string;
  };

  export class GetSceneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSceneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetWorkspaceRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
  };

  export class GetWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkspaceError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListComponentTypesRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    body?: WorkspacesComponentTypesListRequest;
  };

  export class ListComponentTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentTypesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListEntitiesRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    body?: WorkspacesEntitiesListRequest;
  };

  export class ListEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntitiesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListScenesRequest = {
    /** The ID of the workspace that contains the scenes. */
    workspaceId: string;
    body?: WorkspacesScenesListRequest;
  };

  export class ListScenesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScenesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSyncJobsRequest = {
    /** The ID of the workspace that contains the sync job. */
    workspaceId: string;
    body?: WorkspacesSyncJobsListRequest;
  };

  export class ListSyncJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSyncJobsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSyncResourcesRequest = {
    /** The ID of the workspace that contains the sync job. */
    workspaceId: string;
    /** The sync source. Currently the only supported syncSource is SITEWISE . */
    syncSource: string;
    body?: WorkspacesSyncJobsResourcesListRequest;
  };

  export class ListSyncResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSyncResourcesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateComponentTypeRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    /** The ID of the component type. */
    componentTypeId: string;
    body?: WorkspacesComponentTypesRequestUpdateComponentType;
  };

  export class UpdateComponentTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateComponentTypeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateEntityRequest = {
    /** The ID of the workspace that contains the entity. */
    workspaceId: string;
    /** The ID of the entity. */
    entityId: string;
    body?: WorkspacesEntitiesRequestUpdateEntity;
  };

  export class UpdateEntityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEntityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateSceneRequest = {
    /** The ID of the workspace that contains the scene. */
    workspaceId: string;
    /** The ID of the scene. */
    sceneId: string;
    body?: WorkspacesScenesRequestUpdateScene;
  };

  export class UpdateSceneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSceneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceRequest = {
    /** The ID of the workspace. */
    workspaceId: string;
    body?: WorkspacesRequestUpdateWorkspace;
  };

  export class UpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
