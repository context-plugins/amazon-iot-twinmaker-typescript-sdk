<!-- Generated file — do not edit; regenerated with the SDK. -->

# SyncJobs — operations

Accessor: `client.syncJobs` · Source: `src/resources/sync-jobs.ts` · 3 operations · Request and error types: namespace `SyncJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSyncJob

- **Signature**: `createSyncJob(request: SyncJobs.CreateSyncJobRequest, options?: RequestOptions): ApiPromise<CreateSyncJobResponse, SyncJobs.CreateSyncJobError>`
- **Wire**: `POST /workspaces/{workspaceId}/sync-jobs/{syncSource}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSyncJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `SyncJobs.CreateSyncJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncJobs.CreateSyncJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `syncSource` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesSyncJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesSyncJobsRequest` | `workspacesSyncJobsRequestSchema` | `src/models/workspaces-sync-jobs-request.ts` |
| `CreateSyncJobResponse` | `createSyncJobResponseSchema` | `src/models/create-sync-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSyncJob

- **Signature**: `deleteSyncJob(request: SyncJobs.DeleteSyncJobRequest, options?: RequestOptions): ApiPromise<DeleteSyncJobResponse, SyncJobs.DeleteSyncJobError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/sync-jobs/{syncSource}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSyncJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `SyncJobs.DeleteSyncJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncJobs.DeleteSyncJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `syncSource` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSyncJobResponse` | `deleteSyncJobResponseSchema` | `src/models/delete-sync-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSyncJob

- **Signature**: `getSyncJob(request: SyncJobs.GetSyncJobRequest, options?: RequestOptions): ApiPromise<GetSyncJobResponse, SyncJobs.GetSyncJobError>`
- **Wire**: `GET /sync-jobs/{syncSource}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSyncJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `SyncJobs.GetSyncJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncJobs.GetSyncJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `syncSource` | `path` | `string` | yes |
| `workspace` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSyncJobResponse` | `getSyncJobResponseSchema` | `src/models/get-sync-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

