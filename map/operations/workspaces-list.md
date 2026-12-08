<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkspacesList — operations

Accessor: `client.workspacesList` · Source: `src/resources/workspaces-list.ts` · 1 operation · Request and error types: namespace `WorkspacesList`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listWorkspaces

- **Signature**: `listWorkspaces(request?: WorkspacesList.ListWorkspacesRequest, options?: RequestOptions): ApiPromise<ListWorkspacesResponse, WorkspacesList.ListWorkspacesError>`
- **Wire**: `POST /workspaces-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkspacesResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `WorkspacesList.ListWorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkspacesList.ListWorkspacesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WorkspacesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesListRequest` | `workspacesListRequestSchema` | `src/models/workspaces-list-request.ts` |
| `ListWorkspacesResponse` | `listWorkspacesResponseSchema` | `src/models/list-workspaces-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

