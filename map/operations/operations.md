<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 6 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelMetadataTransferJob

- **Signature**: `cancelMetadataTransferJob(request: Operations.CancelMetadataTransferJobRequest, options?: RequestOptions): ApiPromise<CancelMetadataTransferJobResponse, Operations.CancelMetadataTransferJobError>`
- **Wire**: `PUT /metadata-transfer-jobs/{metadataTransferJobId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelMetadataTransferJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.CancelMetadataTransferJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelMetadataTransferJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metadataTransferJobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelMetadataTransferJobResponse` | `cancelMetadataTransferJobResponseSchema` | `src/models/cancel-metadata-transfer-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createMetadataTransferJob

- **Signature**: `createMetadataTransferJob(request?: Operations.CreateMetadataTransferJobRequest, options?: RequestOptions): ApiPromise<CreateMetadataTransferJobResponse, Operations.CreateMetadataTransferJobError>`
- **Wire**: `POST /metadata-transfer-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMetadataTransferJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.CreateMetadataTransferJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateMetadataTransferJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetadataTransferJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetadataTransferJobsRequest` | `metadataTransferJobsRequestSchema` | `src/models/metadata-transfer-jobs-request.ts` |
| `CreateMetadataTransferJobResponse` | `createMetadataTransferJobResponseSchema` | `src/models/create-metadata-transfer-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMetadataTransferJob

- **Signature**: `getMetadataTransferJob(request: Operations.GetMetadataTransferJobRequest, options?: RequestOptions): ApiPromise<GetMetadataTransferJobResponse, Operations.GetMetadataTransferJobError>`
- **Wire**: `GET /metadata-transfer-jobs/{metadataTransferJobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMetadataTransferJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.GetMetadataTransferJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMetadataTransferJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `metadataTransferJobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMetadataTransferJobResponse` | `getMetadataTransferJobResponseSchema` | `src/models/get-metadata-transfer-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listComponents

- **Signature**: `listComponents(request: Operations.ListComponentsRequest, options?: RequestOptions): ApiPromise<ListComponentsResponse, Operations.ListComponentsError>`
- **Wire**: `POST /workspaces/{workspaceId}/entities/{entityId}/components-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListComponentsResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.ListComponentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListComponentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `entityId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntitiesComponentsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntitiesComponentsListRequest` | `workspacesEntitiesComponentsListRequestSchema` | `src/models/workspaces-entities-components-list-request.ts` |
| `ListComponentsResponse` | `listComponentsResponseSchema` | `src/models/list-components-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMetadataTransferJobs

- **Signature**: `listMetadataTransferJobs(request?: Operations.ListMetadataTransferJobsRequest, options?: RequestOptions): ApiPromise<ListMetadataTransferJobsResponse, Operations.ListMetadataTransferJobsError>`
- **Wire**: `POST /metadata-transfer-jobs-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMetadataTransferJobsResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.ListMetadataTransferJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListMetadataTransferJobsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetadataTransferJobsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetadataTransferJobsListRequest` | `metadataTransferJobsListRequestSchema` | `src/models/metadata-transfer-jobs-list-request.ts` |
| `ListMetadataTransferJobsResponse` | `listMetadataTransferJobsResponseSchema` | `src/models/list-metadata-transfer-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProperties

- **Signature**: `listProperties(request: Operations.ListPropertiesRequest, options?: RequestOptions): ApiPromise<ListPropertiesResponse, Operations.ListPropertiesError>`
- **Wire**: `POST /workspaces/{workspaceId}/properties-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPropertiesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Operations.ListPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPropertiesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPropertiesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPropertiesListRequest` | `workspacesPropertiesListRequestSchema` | `src/models/workspaces-properties-list-request.ts` |
| `ListPropertiesResponse` | `listPropertiesResponseSchema` | `src/models/list-properties-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

