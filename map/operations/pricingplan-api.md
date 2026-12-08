<!-- Generated file — do not edit; regenerated with the SDK. -->

# PricingplanApi — operations

Accessor: `client.pricingplanApi` · Source: `src/resources/pricingplan-api.ts` · 2 operations · Request and error types: namespace `PricingplanApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-twinmaker`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPricingPlan

- **Signature**: `getPricingPlan(options?: RequestOptions): ApiPromise<GetPricingPlanResponse, PricingplanApi.GetPricingPlanError>`
- **Wire**: `GET /pricingplan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPricingPlanResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `PricingplanApi.GetPricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPricingPlanResponse` | `getPricingPlanResponseSchema` | `src/models/get-pricing-plan-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updatePricingPlan

- **Signature**: `updatePricingPlan(request?: PricingplanApi.UpdatePricingPlanRequest, options?: RequestOptions): ApiPromise<UpdatePricingPlanResponse, PricingplanApi.UpdatePricingPlanError>`
- **Wire**: `POST /pricingplan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePricingPlanResponse`
- **Error**: `AmazonIotTwinmakerError` with `kind: "api"`, an instance of `PricingplanApi.UpdatePricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PricingplanApi.UpdatePricingPlanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PricingplanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PricingplanRequest` | `pricingplanRequestSchema` | `src/models/pricingplan-request.ts` |
| `UpdatePricingPlanResponse` | `updatePricingPlanResponseSchema` | `src/models/update-pricing-plan-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

