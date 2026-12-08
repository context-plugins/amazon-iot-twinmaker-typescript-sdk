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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createSyncJobResponseSchema,
  type CreateSyncJobResponse,
} from "../models/create-sync-job-response.js";
import {
  deleteSyncJobResponseSchema,
  type DeleteSyncJobResponse,
} from "../models/delete-sync-job-response.js";
import { getSyncJobResponseSchema, type GetSyncJobResponse } from "../models/get-sync-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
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
  workspacesSyncJobsRequestSchema,
  type WorkspacesSyncJobsRequest,
} from "../models/workspaces-sync-jobs-request.js";
import type { Servers } from "../servers.js";

export class SyncJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Sync Job
   *
   * @remarks
   * This action creates a SyncJob.
   *
   * @returns Success
   *
   * @throws {@link SyncJobs.CreateSyncJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSyncJob(
    request: SyncJobs.CreateSyncJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSyncJobResponse, SyncJobs.CreateSyncJobError> {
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
        errorFactory: SyncJobs.CreateSyncJobError,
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
   * @throws {@link SyncJobs.DeleteSyncJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSyncJob(
    request: SyncJobs.DeleteSyncJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSyncJobResponse, SyncJobs.DeleteSyncJobError> {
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
        errorFactory: SyncJobs.DeleteSyncJobError,
      },
      options,
    );
  }

  /**
   * Get Sync Job
   *
   * @remarks
   * Gets the SyncJob.
   *
   * @returns Success
   *
   * @throws {@link SyncJobs.GetSyncJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSyncJob(
    request: SyncJobs.GetSyncJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSyncJobResponse, SyncJobs.GetSyncJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sync-jobs/{syncSource}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "syncSource", value: request.syncSource, schema: s.string() }],
        query: [{ name: "workspace", value: request.workspace, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSyncJobResponseSchema },
        errorFactory: SyncJobs.GetSyncJobError,
      },
      options,
    );
  }
}

export namespace SyncJobs {
  export type CreateSyncJobRequest = {
    /** The workspace ID. */
    workspaceId: string;
    /** The sync source. Currently the only supported syncSoource is SITEWISE . */
    syncSource: string;
    body?: WorkspacesSyncJobsRequest;
  };

  export class CreateSyncJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSyncJobError> = [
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

  export type DeleteSyncJobRequest = {
    /** The workspace ID. */
    workspaceId: string;
    /** The sync source. Currently the only supported syncSource is SITEWISE . */
    syncSource: string;
  };

  export class DeleteSyncJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSyncJobError> = [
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

  export type GetSyncJobRequest = {
    /** The sync source. Currently the only supported syncSource is SITEWISE . */
    syncSource: string;
    /** The workspace ID. */
    workspace?: string;
  };

  export class GetSyncJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSyncJobError> = [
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
