<!-- Generated file — do not edit; regenerated with the SDK. -->

# Queries — operations

Accessor: `client.queries` · Source: `src/resources/queries.ts` · 1 operation · Request and error types: namespace `Queries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### executeQuery

- **Signature**: `executeQuery(request?: Queries.ExecuteQueryRequest, options?: RequestOptions): ApiPromise<ExecuteQueryResponse, Queries.ExecuteQueryError>`
- **Wire**: `POST /queries/execution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteQueryResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Queries.ExecuteQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"queryTimeoutException"` [400] `QueryTimeoutException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.ExecuteQueryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `QueriesExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueriesExecutionRequest` | `queriesExecutionRequestSchema` | `src/models/queries-execution-request.ts` |
| `ExecuteQueryResponse` | `executeQueryResponseSchema` | `src/models/execute-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `QueryTimeoutException` | `queryTimeoutExceptionSchema` | `src/models/query-timeout-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

