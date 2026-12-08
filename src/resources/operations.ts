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
  cancelMetadataTransferJobResponseSchema,
  type CancelMetadataTransferJobResponse,
} from "../models/cancel-metadata-transfer-job-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createMetadataTransferJobResponseSchema,
  type CreateMetadataTransferJobResponse,
} from "../models/create-metadata-transfer-job-response.js";
import {
  getMetadataTransferJobResponseSchema,
  type GetMetadataTransferJobResponse,
} from "../models/get-metadata-transfer-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listComponentsResponseSchema,
  type ListComponentsResponse,
} from "../models/list-components-response.js";
import {
  listMetadataTransferJobsResponseSchema,
  type ListMetadataTransferJobsResponse,
} from "../models/list-metadata-transfer-jobs-response.js";
import {
  listPropertiesResponseSchema,
  type ListPropertiesResponse,
} from "../models/list-properties-response.js";
import {
  metadataTransferJobsListRequestSchema,
  type MetadataTransferJobsListRequest,
} from "../models/metadata-transfer-jobs-list-request.js";
import {
  metadataTransferJobsRequestSchema,
  type MetadataTransferJobsRequest,
} from "../models/metadata-transfer-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workspacesEntitiesComponentsListRequestSchema,
  type WorkspacesEntitiesComponentsListRequest,
} from "../models/workspaces-entities-components-list-request.js";
import {
  workspacesPropertiesListRequestSchema,
  type WorkspacesPropertiesListRequest,
} from "../models/workspaces-properties-list-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Metadata Transfer Job
   *
   * @remarks
   * Cancels the metadata transfer job.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelMetadataTransferJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelMetadataTransferJob(
    request: Operations.CancelMetadataTransferJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelMetadataTransferJobResponse, Operations.CancelMetadataTransferJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/metadata-transfer-jobs/{metadataTransferJobId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "metadataTransferJobId", value: request.metadataTransferJobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelMetadataTransferJobResponseSchema },
        errorFactory: Operations.CancelMetadataTransferJobError,
      },
      options,
    );
  }

  /**
   * Create Metadata Transfer Job
   *
   * @remarks
   * Creates a new metadata transfer job.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateMetadataTransferJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMetadataTransferJob(
    request: Operations.CreateMetadataTransferJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMetadataTransferJobResponse, Operations.CreateMetadataTransferJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metadata-transfer-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metadataTransferJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMetadataTransferJobResponseSchema },
        errorFactory: Operations.CreateMetadataTransferJobError,
      },
      options,
    );
  }

  /**
   * Get Metadata Transfer Job
   *
   * @remarks
   * Gets a nmetadata transfer job.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMetadataTransferJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetadataTransferJob(
    request: Operations.GetMetadataTransferJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMetadataTransferJobResponse, Operations.GetMetadataTransferJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/metadata-transfer-jobs/{metadataTransferJobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "metadataTransferJobId", value: request.metadataTransferJobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMetadataTransferJobResponseSchema },
        errorFactory: Operations.GetMetadataTransferJobError,
      },
      options,
    );
  }

  /**
   * List Components
   *
   * @remarks
   * This API lists the components of an entity.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListComponentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponents(
    request: Operations.ListComponentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListComponentsResponse, Operations.ListComponentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/entities/{entityId}/components-list"),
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
          schema: s.optional(s.lazy(() => workspacesEntitiesComponentsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listComponentsResponseSchema },
        errorFactory: Operations.ListComponentsError,
      },
      options,
    );
  }

  /**
   * List Metadata Transfer Jobs
   *
   * @remarks
   * Lists the metadata transfer jobs.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListMetadataTransferJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMetadataTransferJobs(
    request: Operations.ListMetadataTransferJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMetadataTransferJobsResponse, Operations.ListMetadataTransferJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metadata-transfer-jobs-list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metadataTransferJobsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listMetadataTransferJobsResponseSchema },
        errorFactory: Operations.ListMetadataTransferJobsError,
      },
      options,
    );
  }

  /**
   * List Properties
   *
   * @remarks
   * This API lists the properties of a component.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPropertiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProperties(
    request: Operations.ListPropertiesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPropertiesResponse, Operations.ListPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/properties-list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesPropertiesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPropertiesResponseSchema },
        errorFactory: Operations.ListPropertiesError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CancelMetadataTransferJobRequest = {
    /** The metadata transfer job Id. */
    metadataTransferJobId: string;
  };

  export class CancelMetadataTransferJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelMetadataTransferJobError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateMetadataTransferJobRequest = {
    body?: MetadataTransferJobsRequest;
  };

  export class CreateMetadataTransferJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMetadataTransferJobError> = [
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

  export type GetMetadataTransferJobRequest = {
    /** The metadata transfer job Id. */
    metadataTransferJobId: string;
  };

  export class GetMetadataTransferJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetadataTransferJobError> = [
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

  export type ListComponentsRequest = {
    /** The workspace ID. */
    workspaceId: string;
    /** The ID for the entity whose metadata (component/properties) is returned by the operation. */
    entityId: string;
    body?: WorkspacesEntitiesComponentsListRequest;
  };

  export class ListComponentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentsError> = [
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

  export type ListMetadataTransferJobsRequest = {
    body?: MetadataTransferJobsListRequest;
  };

  export class ListMetadataTransferJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMetadataTransferJobsError> = [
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

  export type ListPropertiesRequest = {
    /** The workspace ID. */
    workspaceId: string;
    body?: WorkspacesPropertiesListRequest;
  };

  export class ListPropertiesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPropertiesError> = [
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
}
