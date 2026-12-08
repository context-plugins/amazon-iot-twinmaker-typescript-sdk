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
import { executeQueryResponseSchema, type ExecuteQueryResponse } from "../models/execute-query-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  queriesExecutionRequestSchema,
  type QueriesExecutionRequest,
} from "../models/queries-execution-request.js";
import {
  queryTimeoutExceptionSchema,
  type QueryTimeoutException,
} from "../models/query-timeout-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Queries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Execute Query
   *
   * @remarks
   * Run queries to access information from your knowledge graph of entities within individual
   * workspaces. The ExecuteQuery action only works with Amazon Web Services Java SDK2. ExecuteQuery
   * will not work with any Amazon Web Services Java SDK version &lt; 2.x.
   *
   * @returns Success
   *
   * @throws {@link Queries.ExecuteQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotTwinmakerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executeQuery(
    request: Queries.ExecuteQueryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteQueryResponse, Queries.ExecuteQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queries/execution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queriesExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: executeQueryResponseSchema },
        errorFactory: Queries.ExecuteQueryError,
      },
      options,
    );
  }
}

export namespace Queries {
  export type ExecuteQueryRequest = {
    body?: QueriesExecutionRequest;
  };

  export class ExecuteQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"queryTimeoutException", QueryTimeoutException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteQueryError> = [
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
        on: 400,
        kind: "queryTimeoutException",
        decode: { kind: "json", schema: queryTimeoutExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
