<!-- Generated file — do not edit; regenerated with the SDK. -->

# TagsList — operations

Accessor: `client.tagsList` · Source: `src/resources/tags-list.ts` · 1 operation · Request and error types: namespace `TagsList`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTagsForResource

- **Signature**: `listTagsForResource(request?: TagsList.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, TagsList.ListTagsForResourceError>`
- **Wire**: `POST /tags-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `TagsList.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagsList.ListTagsForResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsListRequest` | `tagsListRequestSchema` | `src/models/tags-list-request.ts` |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

