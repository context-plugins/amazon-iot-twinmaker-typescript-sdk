<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workspaces — operations

Accessor: `client.workspaces` · Source: `src/resources/workspaces.ts` · 26 operations · Request and error types: namespace `Workspaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchPutPropertyValues

- **Signature**: `batchPutPropertyValues(request: Workspaces.BatchPutPropertyValuesRequest, options?: RequestOptions): ApiPromise<BatchPutPropertyValuesResponse, Workspaces.BatchPutPropertyValuesError>`
- **Wire**: `POST /workspaces/{workspaceId}/entity-properties`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutPropertyValuesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.BatchPutPropertyValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.BatchPutPropertyValuesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntityPropertiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntityPropertiesRequest` | `workspacesEntityPropertiesRequestSchema` | `src/models/workspaces-entity-properties-request.ts` |
| `BatchPutPropertyValuesResponse` | `batchPutPropertyValuesResponseSchema` | `src/models/batch-put-property-values-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createComponentType

- **Signature**: `createComponentType(request: Workspaces.CreateComponentTypeRequest, options?: RequestOptions): ApiPromise<CreateComponentTypeResponse, Workspaces.CreateComponentTypeError>`
- **Wire**: `POST /workspaces/{workspaceId}/component-types/{componentTypeId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateComponentTypeResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.CreateComponentTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateComponentTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `componentTypeId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesComponentTypesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesComponentTypesRequest` | `workspacesComponentTypesRequestSchema` | `src/models/workspaces-component-types-request.ts` |
| `CreateComponentTypeResponse` | `createComponentTypeResponseSchema` | `src/models/create-component-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createEntity

- **Signature**: `createEntity(request: Workspaces.CreateEntityRequest, options?: RequestOptions): ApiPromise<CreateEntityResponse, Workspaces.CreateEntityError>`
- **Wire**: `POST /workspaces/{workspaceId}/entities`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEntityResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.CreateEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateEntityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntitiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntitiesRequest` | `workspacesEntitiesRequestSchema` | `src/models/workspaces-entities-request.ts` |
| `CreateEntityResponse` | `createEntityResponseSchema` | `src/models/create-entity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createScene

- **Signature**: `createScene(request: Workspaces.CreateSceneRequest, options?: RequestOptions): ApiPromise<CreateSceneResponse, Workspaces.CreateSceneError>`
- **Wire**: `POST /workspaces/{workspaceId}/scenes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSceneResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.CreateSceneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateSceneRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesScenesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesScenesRequest` | `workspacesScenesRequestSchema` | `src/models/workspaces-scenes-request.ts` |
| `CreateSceneResponse` | `createSceneResponseSchema` | `src/models/create-scene-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSyncJob2

- **Signature**: `createSyncJob2(request: Workspaces.CreateSyncJob2Request, options?: RequestOptions): ApiPromise<CreateSyncJobResponse, Workspaces.CreateSyncJob2Error>`
- **Wire**: `POST /workspaces/{workspaceId}/sync-jobs/{syncSource}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSyncJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.CreateSyncJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateSyncJob2Request` (3):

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

### createWorkspace

- **Signature**: `createWorkspace(request: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise<CreateWorkspaceResponse, Workspaces.CreateWorkspaceError>`
- **Wire**: `POST /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkspaceResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.CreateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequest` | `workspacesRequestSchema` | `src/models/workspaces-request.ts` |
| `CreateWorkspaceResponse` | `createWorkspaceResponseSchema` | `src/models/create-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteComponentType

- **Signature**: `deleteComponentType(request: Workspaces.DeleteComponentTypeRequest, options?: RequestOptions): ApiPromise<DeleteComponentTypeResponse, Workspaces.DeleteComponentTypeError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/component-types/{componentTypeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteComponentTypeResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.DeleteComponentTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteComponentTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `componentTypeId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteComponentTypeResponse` | `deleteComponentTypeResponseSchema` | `src/models/delete-component-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteEntity

- **Signature**: `deleteEntity(request: Workspaces.DeleteEntityRequest, options?: RequestOptions): ApiPromise<DeleteEntityResponse, Workspaces.DeleteEntityError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/entities/{entityId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteEntityResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.DeleteEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteEntityRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `entityId` | `path` | `string` | yes |
| `isRecursive` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteEntityResponse` | `deleteEntityResponseSchema` | `src/models/delete-entity-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteScene

- **Signature**: `deleteScene(request: Workspaces.DeleteSceneRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Workspaces.DeleteSceneError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/scenes/{sceneId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.DeleteSceneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteSceneRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `sceneId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSyncJob2

- **Signature**: `deleteSyncJob2(request: Workspaces.DeleteSyncJob2Request, options?: RequestOptions): ApiPromise<DeleteSyncJobResponse, Workspaces.DeleteSyncJob2Error>`
- **Wire**: `DELETE /workspaces/{workspaceId}/sync-jobs/{syncSource}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSyncJobResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.DeleteSyncJob2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteSyncJob2Request` (2):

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

### deleteWorkspace

- **Signature**: `deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise<DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError>`
- **Wire**: `DELETE /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkspaceResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.DeleteWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkspaceResponse` | `deleteWorkspaceResponseSchema` | `src/models/delete-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getComponentType

- **Signature**: `getComponentType(request: Workspaces.GetComponentTypeRequest, options?: RequestOptions): ApiPromise<GetComponentTypeResponse, Workspaces.GetComponentTypeError>`
- **Wire**: `GET /workspaces/{workspaceId}/component-types/{componentTypeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetComponentTypeResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetComponentTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetComponentTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `componentTypeId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetComponentTypeResponse` | `getComponentTypeResponseSchema` | `src/models/get-component-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEntity

- **Signature**: `getEntity(request: Workspaces.GetEntityRequest, options?: RequestOptions): ApiPromise<GetEntityResponse, Workspaces.GetEntityError>`
- **Wire**: `GET /workspaces/{workspaceId}/entities/{entityId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEntityResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetEntityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `entityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEntityResponse` | `getEntityResponseSchema` | `src/models/get-entity-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPropertyValue

- **Signature**: `getPropertyValue(request: Workspaces.GetPropertyValueRequest, options?: RequestOptions): ApiPromise<GetPropertyValueResponse, Workspaces.GetPropertyValueError>`
- **Wire**: `POST /workspaces/{workspaceId}/entity-properties/value`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPropertyValueResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetPropertyValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"connectorFailureException"` [424] `ConnectorFailureException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetPropertyValueRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntityPropertiesValueRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntityPropertiesValueRequest` | `workspacesEntityPropertiesValueRequestSchema` | `src/models/workspaces-entity-properties-value-request.ts` |
| `GetPropertyValueResponse` | `getPropertyValueResponseSchema` | `src/models/get-property-value-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConnectorFailureException` | `connectorFailureExceptionSchema` | `src/models/connector-failure-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPropertyValueHistory

- **Signature**: `getPropertyValueHistory(request: Workspaces.GetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise<GetPropertyValueHistoryResponse, Workspaces.GetPropertyValueHistoryError>`
- **Wire**: `POST /workspaces/{workspaceId}/entity-properties/history`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPropertyValueHistoryResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetPropertyValueHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"connectorFailureException"` [424] `ConnectorFailureException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetPropertyValueHistoryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntityPropertiesHistoryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntityPropertiesHistoryRequest` | `workspacesEntityPropertiesHistoryRequestSchema` | `src/models/workspaces-entity-properties-history-request.ts` |
| `GetPropertyValueHistoryResponse` | `getPropertyValueHistoryResponseSchema` | `src/models/get-property-value-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConnectorFailureException` | `connectorFailureExceptionSchema` | `src/models/connector-failure-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getScene

- **Signature**: `getScene(request: Workspaces.GetSceneRequest, options?: RequestOptions): ApiPromise<GetSceneResponse, Workspaces.GetSceneError>`
- **Wire**: `GET /workspaces/{workspaceId}/scenes/{sceneId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSceneResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetSceneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetSceneRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `sceneId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSceneResponse` | `getSceneResponseSchema` | `src/models/get-scene-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getWorkspace

- **Signature**: `getWorkspace(request: Workspaces.GetWorkspaceRequest, options?: RequestOptions): ApiPromise<GetWorkspaceResponse, Workspaces.GetWorkspaceError>`
- **Wire**: `GET /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetWorkspaceResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.GetWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetWorkspaceResponse` | `getWorkspaceResponseSchema` | `src/models/get-workspace-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listComponentTypes

- **Signature**: `listComponentTypes(request: Workspaces.ListComponentTypesRequest, options?: RequestOptions): ApiPromise<ListComponentTypesResponse, Workspaces.ListComponentTypesError>`
- **Wire**: `POST /workspaces/{workspaceId}/component-types-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListComponentTypesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.ListComponentTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListComponentTypesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesComponentTypesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesComponentTypesListRequest` | `workspacesComponentTypesListRequestSchema` | `src/models/workspaces-component-types-list-request.ts` |
| `ListComponentTypesResponse` | `listComponentTypesResponseSchema` | `src/models/list-component-types-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEntities

- **Signature**: `listEntities(request: Workspaces.ListEntitiesRequest, options?: RequestOptions): ApiPromise<ListEntitiesResponse, Workspaces.ListEntitiesError>`
- **Wire**: `POST /workspaces/{workspaceId}/entities-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEntitiesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.ListEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListEntitiesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntitiesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntitiesListRequest` | `workspacesEntitiesListRequestSchema` | `src/models/workspaces-entities-list-request.ts` |
| `ListEntitiesResponse` | `listEntitiesResponseSchema` | `src/models/list-entities-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listScenes

- **Signature**: `listScenes(request: Workspaces.ListScenesRequest, options?: RequestOptions): ApiPromise<ListScenesResponse, Workspaces.ListScenesError>`
- **Wire**: `POST /workspaces/{workspaceId}/scenes-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListScenesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.ListScenesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListScenesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesScenesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesScenesListRequest` | `workspacesScenesListRequestSchema` | `src/models/workspaces-scenes-list-request.ts` |
| `ListScenesResponse` | `listScenesResponseSchema` | `src/models/list-scenes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSyncJobs

- **Signature**: `listSyncJobs(request: Workspaces.ListSyncJobsRequest, options?: RequestOptions): ApiPromise<ListSyncJobsResponse, Workspaces.ListSyncJobsError>`
- **Wire**: `POST /workspaces/{workspaceId}/sync-jobs-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSyncJobsResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.ListSyncJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListSyncJobsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesSyncJobsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesSyncJobsListRequest` | `workspacesSyncJobsListRequestSchema` | `src/models/workspaces-sync-jobs-list-request.ts` |
| `ListSyncJobsResponse` | `listSyncJobsResponseSchema` | `src/models/list-sync-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSyncResources

- **Signature**: `listSyncResources(request: Workspaces.ListSyncResourcesRequest, options?: RequestOptions): ApiPromise<ListSyncResourcesResponse, Workspaces.ListSyncResourcesError>`
- **Wire**: `POST /workspaces/{workspaceId}/sync-jobs/{syncSource}/resources-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSyncResourcesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.ListSyncResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListSyncResourcesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `syncSource` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesSyncJobsResourcesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesSyncJobsResourcesListRequest` | `workspacesSyncJobsResourcesListRequestSchema` | `src/models/workspaces-sync-jobs-resources-list-request.ts` |
| `ListSyncResourcesResponse` | `listSyncResourcesResponseSchema` | `src/models/list-sync-resources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateComponentType

- **Signature**: `updateComponentType(request: Workspaces.UpdateComponentTypeRequest, options?: RequestOptions): ApiPromise<UpdateComponentTypeResponse, Workspaces.UpdateComponentTypeError>`
- **Wire**: `PUT /workspaces/{workspaceId}/component-types/{componentTypeId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateComponentTypeResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.UpdateComponentTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateComponentTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `componentTypeId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesComponentTypesRequestUpdateComponentType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesComponentTypesRequestUpdateComponentType` | `workspacesComponentTypesRequestUpdateComponentTypeSchema` | `src/models/workspaces-component-types-request-update-component-type.ts` |
| `UpdateComponentTypeResponse` | `updateComponentTypeResponseSchema` | `src/models/update-component-type-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEntity

- **Signature**: `updateEntity(request: Workspaces.UpdateEntityRequest, options?: RequestOptions): ApiPromise<UpdateEntityResponse, Workspaces.UpdateEntityError>`
- **Wire**: `PUT /workspaces/{workspaceId}/entities/{entityId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEntityResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.UpdateEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateEntityRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `entityId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEntitiesRequestUpdateEntity` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEntitiesRequestUpdateEntity` | `workspacesEntitiesRequestUpdateEntitySchema` | `src/models/workspaces-entities-request-update-entity.ts` |
| `UpdateEntityResponse` | `updateEntityResponseSchema` | `src/models/update-entity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateScene

- **Signature**: `updateScene(request: Workspaces.UpdateSceneRequest, options?: RequestOptions): ApiPromise<UpdateSceneResponse, Workspaces.UpdateSceneError>`
- **Wire**: `PUT /workspaces/{workspaceId}/scenes/{sceneId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSceneResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.UpdateSceneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateSceneRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `sceneId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesScenesRequestUpdateScene` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesScenesRequestUpdateScene` | `workspacesScenesRequestUpdateSceneSchema` | `src/models/workspaces-scenes-request-update-scene.ts` |
| `UpdateSceneResponse` | `updateSceneResponseSchema` | `src/models/update-scene-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkspace

- **Signature**: `updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise<UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError>`
- **Wire**: `PUT /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateWorkspaceResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesRequestUpdateWorkspace` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequestUpdateWorkspace` | `workspacesRequestUpdateWorkspaceSchema` | `src/models/workspaces-request-update-workspace.ts` |
| `UpdateWorkspaceResponse` | `updateWorkspaceResponseSchema` | `src/models/update-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

