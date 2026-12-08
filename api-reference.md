# Reference

> Source: [AmazonIotTwinmakerClient](src/client.ts)

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>cancelMetadataTransferJob(request: Operations.CancelMetadataTransferJobRequest, options?: RequestOptions): ApiPromise&lt;CancelMetadataTransferJobResponse, Operations.CancelMetadataTransferJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the metadata transfer job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelMetadataTransferJob({
    metadataTransferJobId: "some example string",
  });
  // TODO: Handle 'response' of type CancelMetadataTransferJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelMetadataTransferJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelMetadataTransferJob({ metadataTransferJobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelMetadataTransferJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metadataTransferJobId</code> | <code>string</code> | The metadata transfer job Id. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelMetadataTransferJob(request)`

- **OnSuccess**: <code>[CancelMetadataTransferJobResponse](src/models/cancel-metadata-transfer-job-response.ts)</code>
- **OnError**: throws <code>[Operations.CancelMetadataTransferJobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelMetadataTransferJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelMetadataTransferJobResponse, Operations.CancelMetadataTransferJobError&gt;</code>, with `result.value` of type <code>[CancelMetadataTransferJobResponse](src/models/cancel-metadata-transfer-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMetadataTransferJob(request?: Operations.CreateMetadataTransferJobRequest, options?: RequestOptions): ApiPromise&lt;CreateMetadataTransferJobResponse, Operations.CreateMetadataTransferJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new metadata transfer job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createMetadataTransferJob();
  // TODO: Handle 'response' of type CreateMetadataTransferJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateMetadataTransferJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createMetadataTransferJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMetadataTransferJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MetadataTransferJobsRequest](src/models/metadata-transfer-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createMetadataTransferJob(request)`

- **OnSuccess**: <code>[CreateMetadataTransferJobResponse](src/models/create-metadata-transfer-job-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateMetadataTransferJobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createMetadataTransferJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMetadataTransferJobResponse, Operations.CreateMetadataTransferJobError&gt;</code>, with `result.value` of type <code>[CreateMetadataTransferJobResponse](src/models/create-metadata-transfer-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetadataTransferJob(request: Operations.GetMetadataTransferJobRequest, options?: RequestOptions): ApiPromise&lt;GetMetadataTransferJobResponse, Operations.GetMetadataTransferJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a nmetadata transfer job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getMetadataTransferJob({
    metadataTransferJobId: "some example string",
  });
  // TODO: Handle 'response' of type GetMetadataTransferJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMetadataTransferJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getMetadataTransferJob({ metadataTransferJobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMetadataTransferJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>metadataTransferJobId</code> | <code>string</code> | The metadata transfer job Id. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMetadataTransferJob(request)`

- **OnSuccess**: <code>[GetMetadataTransferJobResponse](src/models/get-metadata-transfer-job-response.ts)</code>
- **OnError**: throws <code>[Operations.GetMetadataTransferJobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMetadataTransferJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMetadataTransferJobResponse, Operations.GetMetadataTransferJobError&gt;</code>, with `result.value` of type <code>[GetMetadataTransferJobResponse](src/models/get-metadata-transfer-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponents(request: Operations.ListComponentsRequest, options?: RequestOptions): ApiPromise&lt;ListComponentsResponse, Operations.ListComponentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API lists the components of an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listComponents({
    workspaceId: "some example string",
    entityId: "some example string",
  });
  // TODO: Handle 'response' of type ListComponentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListComponentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listComponents({ workspaceId: "some example string", entityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>entityId</code> | <code>string</code> | The ID for the entity whose metadata (component/properties) is returned by the operation. |
| <code>body?</code> | <code>[WorkspacesEntitiesComponentsListRequest](src/models/workspaces-entities-components-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listComponents(request)`

- **OnSuccess**: <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: throws <code>[Operations.ListComponentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listComponents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentsResponse, Operations.ListComponentsError&gt;</code>, with `result.value` of type <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMetadataTransferJobs(request?: Operations.ListMetadataTransferJobsRequest, options?: RequestOptions): ApiPromise&lt;ListMetadataTransferJobsResponse, Operations.ListMetadataTransferJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the metadata transfer jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listMetadataTransferJobs();
  // TODO: Handle 'response' of type ListMetadataTransferJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListMetadataTransferJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listMetadataTransferJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMetadataTransferJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MetadataTransferJobsListRequest](src/models/metadata-transfer-jobs-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listMetadataTransferJobs(request)`

- **OnSuccess**: <code>[ListMetadataTransferJobsResponse](src/models/list-metadata-transfer-jobs-response.ts)</code>
- **OnError**: throws <code>[Operations.ListMetadataTransferJobsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listMetadataTransferJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMetadataTransferJobsResponse, Operations.ListMetadataTransferJobsError&gt;</code>, with `result.value` of type <code>[ListMetadataTransferJobsResponse](src/models/list-metadata-transfer-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProperties(request: Operations.ListPropertiesRequest, options?: RequestOptions): ApiPromise&lt;ListPropertiesResponse, Operations.ListPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API lists the properties of a component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listProperties({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListPropertiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listProperties({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPropertiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>body?</code> | <code>[WorkspacesPropertiesListRequest](src/models/workspaces-properties-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProperties(request)`

- **OnSuccess**: <code>[ListPropertiesResponse](src/models/list-properties-response.ts)</code>
- **OnError**: throws <code>[Operations.ListPropertiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPropertiesResponse, Operations.ListPropertiesError&gt;</code>, with `result.value` of type <code>[ListPropertiesResponse](src/models/list-properties-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PricingplanApi

> Source: [PricingplanApi](src/resources/pricingplan-api.ts)

<details>
<summary><code>getPricingPlan(options?: RequestOptions): ApiPromise&lt;GetPricingPlanResponse, PricingplanApi.GetPricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pricingplanApi.getPricingPlan();
  // TODO: Handle 'response' of type GetPricingPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type PricingplanApi.GetPricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pricingplanApi.getPricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPricingPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pricingplanApi.getPricingPlan()`

- **OnSuccess**: <code>[GetPricingPlanResponse](src/models/get-pricing-plan-response.ts)</code>
- **OnError**: throws <code>[PricingplanApi.GetPricingPlanError](src/resources/pricingplan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pricingplanApi.getPricingPlan().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPricingPlanResponse, PricingplanApi.GetPricingPlanError&gt;</code>, with `result.value` of type <code>[GetPricingPlanResponse](src/models/get-pricing-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePricingPlan(request?: PricingplanApi.UpdatePricingPlanRequest, options?: RequestOptions): ApiPromise&lt;UpdatePricingPlanResponse, PricingplanApi.UpdatePricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pricingplanApi.updatePricingPlan();
  // TODO: Handle 'response' of type UpdatePricingPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type PricingplanApi.UpdatePricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pricingplanApi.updatePricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePricingPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PricingplanRequest](src/models/pricingplan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pricingplanApi.updatePricingPlan(request)`

- **OnSuccess**: <code>[UpdatePricingPlanResponse](src/models/update-pricing-plan-response.ts)</code>
- **OnError**: throws <code>[PricingplanApi.UpdatePricingPlanError](src/resources/pricingplan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pricingplanApi.updatePricingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePricingPlanResponse, PricingplanApi.UpdatePricingPlanError&gt;</code>, with `result.value` of type <code>[UpdatePricingPlanResponse](src/models/update-pricing-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queries

> Source: [Queries](src/resources/queries.ts)

<details>
<summary><code>executeQuery(request?: Queries.ExecuteQueryRequest, options?: RequestOptions): ApiPromise&lt;ExecuteQueryResponse, Queries.ExecuteQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Run queries to access information from your knowledge graph of entities within individual workspaces. The ExecuteQuery action only works with Amazon Web Services Java SDK2. ExecuteQuery will not work with any Amazon Web Services Java SDK version &lt; 2.x.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queries.executeQuery();
  // TODO: Handle 'response' of type ExecuteQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Queries.ExecuteQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries.executeQuery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[QueriesExecutionRequest](src/models/queries-execution-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.executeQuery(request)`

- **OnSuccess**: <code>[ExecuteQueryResponse](src/models/execute-query-response.ts)</code>
- **OnError**: throws <code>[Queries.ExecuteQueryError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.executeQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteQueryResponse, Queries.ExecuteQueryError&gt;</code>, with `result.value` of type <code>[ExecuteQueryResponse](src/models/execute-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SyncJobs

> Source: [SyncJobs](src/resources/sync-jobs.ts)

<details>
<summary><code>createSyncJob(request: SyncJobs.CreateSyncJobRequest, options?: RequestOptions): ApiPromise&lt;CreateSyncJobResponse, SyncJobs.CreateSyncJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action creates a SyncJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.syncJobs.createSyncJob({
    workspaceId: "some example string",
    syncSource: "some example string",
  });
  // TODO: Handle 'response' of type CreateSyncJobResponse
} catch (err) {
  // TODO: Handle 'err' of type SyncJobs.CreateSyncJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syncJobs
  .createSyncJob({ workspaceId: "some example string", syncSource: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSyncJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSoource is SITEWISE . |
| <code>body?</code> | <code>[WorkspacesSyncJobsRequest](src/models/workspaces-sync-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syncJobs.createSyncJob(request)`

- **OnSuccess**: <code>[CreateSyncJobResponse](src/models/create-sync-job-response.ts)</code>
- **OnError**: throws <code>[SyncJobs.CreateSyncJobError](src/resources/sync-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syncJobs.createSyncJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSyncJobResponse, SyncJobs.CreateSyncJobError&gt;</code>, with `result.value` of type <code>[CreateSyncJobResponse](src/models/create-sync-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSyncJob(request: SyncJobs.DeleteSyncJobRequest, options?: RequestOptions): ApiPromise&lt;DeleteSyncJobResponse, SyncJobs.DeleteSyncJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the SyncJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.syncJobs.deleteSyncJob({
    workspaceId: "some example string",
    syncSource: "some example string",
  });
  // TODO: Handle 'response' of type DeleteSyncJobResponse
} catch (err) {
  // TODO: Handle 'err' of type SyncJobs.DeleteSyncJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syncJobs
  .deleteSyncJob({ workspaceId: "some example string", syncSource: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSyncJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSource is SITEWISE . |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syncJobs.deleteSyncJob(request)`

- **OnSuccess**: <code>[DeleteSyncJobResponse](src/models/delete-sync-job-response.ts)</code>
- **OnError**: throws <code>[SyncJobs.DeleteSyncJobError](src/resources/sync-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syncJobs.deleteSyncJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSyncJobResponse, SyncJobs.DeleteSyncJobError&gt;</code>, with `result.value` of type <code>[DeleteSyncJobResponse](src/models/delete-sync-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSyncJob(request: SyncJobs.GetSyncJobRequest, options?: RequestOptions): ApiPromise&lt;GetSyncJobResponse, SyncJobs.GetSyncJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the SyncJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.syncJobs.getSyncJob({ syncSource: "some example string" });
  // TODO: Handle 'response' of type GetSyncJobResponse
} catch (err) {
  // TODO: Handle 'err' of type SyncJobs.GetSyncJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syncJobs.getSyncJob({ syncSource: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSyncJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSource is SITEWISE . |
| <code>workspace?</code> | <code>string</code> | The workspace ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syncJobs.getSyncJob(request)`

- **OnSuccess**: <code>[GetSyncJobResponse](src/models/get-sync-job-response.ts)</code>
- **OnError**: throws <code>[SyncJobs.GetSyncJobError](src/resources/sync-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syncJobs.getSyncJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSyncJobResponse, SyncJobs.GetSyncJobError&gt;</code>, with `result.value` of type <code>[GetSyncJobResponse](src/models/get-sync-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>tagResource(request?: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | A list of tag key names to remove from the resource. You don't specify the value. Both the key and its associated value are removed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagsList

> Source: [TagsList](src/resources/tags-list.ts)

<details>
<summary><code>listTagsForResource(request?: TagsList.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, TagsList.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags associated with a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsList.listTagsForResource();
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type TagsList.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsList.listTagsForResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagsListRequest](src/models/tags-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsList.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[TagsList.ListTagsForResourceError](src/resources/tags-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsList.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, TagsList.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workspaces

> Source: [Workspaces](src/resources/workspaces.ts)

<details>
<summary><code>batchPutPropertyValues(request: Workspaces.BatchPutPropertyValuesRequest, options?: RequestOptions): ApiPromise&lt;BatchPutPropertyValuesResponse, Workspaces.BatchPutPropertyValuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets values for multiple time series properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.batchPutPropertyValues({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type BatchPutPropertyValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.BatchPutPropertyValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .batchPutPropertyValues({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchPutPropertyValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the properties to set. |
| <code>body?</code> | <code>[WorkspacesEntityPropertiesRequest](src/models/workspaces-entity-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.batchPutPropertyValues(request)`

- **OnSuccess**: <code>[BatchPutPropertyValuesResponse](src/models/batch-put-property-values-response.ts)</code>
- **OnError**: throws <code>[Workspaces.BatchPutPropertyValuesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.batchPutPropertyValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchPutPropertyValuesResponse, Workspaces.BatchPutPropertyValuesError&gt;</code>, with `result.value` of type <code>[BatchPutPropertyValuesResponse](src/models/batch-put-property-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createComponentType(request: Workspaces.CreateComponentTypeRequest, options?: RequestOptions): ApiPromise&lt;CreateComponentTypeResponse, Workspaces.CreateComponentTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a component type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createComponentType({
    workspaceId: "some example string",
    componentTypeId: "some example string",
  });
  // TODO: Handle 'response' of type CreateComponentTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateComponentTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .createComponentType({ workspaceId: "some example string", componentTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateComponentTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the component type. |
| <code>componentTypeId</code> | <code>string</code> | The ID of the component type. |
| <code>body?</code> | <code>[WorkspacesComponentTypesRequest](src/models/workspaces-component-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createComponentType(request)`

- **OnSuccess**: <code>[CreateComponentTypeResponse](src/models/create-component-type-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateComponentTypeError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createComponentType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateComponentTypeResponse, Workspaces.CreateComponentTypeError&gt;</code>, with `result.value` of type <code>[CreateComponentTypeResponse](src/models/create-component-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEntity(request: Workspaces.CreateEntityRequest, options?: RequestOptions): ApiPromise&lt;CreateEntityResponse, Workspaces.CreateEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createEntity({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CreateEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createEntity({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the entity. |
| <code>body?</code> | <code>[WorkspacesEntitiesRequest](src/models/workspaces-entities-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createEntity(request)`

- **OnSuccess**: <code>[CreateEntityResponse](src/models/create-entity-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateEntityError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEntityResponse, Workspaces.CreateEntityError&gt;</code>, with `result.value` of type <code>[CreateEntityResponse](src/models/create-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createScene(request: Workspaces.CreateSceneRequest, options?: RequestOptions): ApiPromise&lt;CreateSceneResponse, Workspaces.CreateSceneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a scene.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createScene({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CreateSceneResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateSceneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createScene({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSceneResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the scene. |
| <code>body?</code> | <code>[WorkspacesScenesRequest](src/models/workspaces-scenes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createScene(request)`

- **OnSuccess**: <code>[CreateSceneResponse](src/models/create-scene-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateSceneError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createScene(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSceneResponse, Workspaces.CreateSceneError&gt;</code>, with `result.value` of type <code>[CreateSceneResponse](src/models/create-scene-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSyncJob2(request: Workspaces.CreateSyncJob2Request, options?: RequestOptions): ApiPromise&lt;CreateSyncJobResponse, Workspaces.CreateSyncJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action creates a SyncJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createSyncJob2({
    workspaceId: "some example string",
    syncSource: "some example string",
  });
  // TODO: Handle 'response' of type CreateSyncJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateSyncJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .createSyncJob2({ workspaceId: "some example string", syncSource: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSyncJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSoource is SITEWISE . |
| <code>body?</code> | <code>[WorkspacesSyncJobsRequest](src/models/workspaces-sync-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createSyncJob2(request)`

- **OnSuccess**: <code>[CreateSyncJobResponse](src/models/create-sync-job-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateSyncJob2Error](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createSyncJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSyncJobResponse, Workspaces.CreateSyncJob2Error&gt;</code>, with `result.value` of type <code>[CreateSyncJobResponse](src/models/create-sync-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWorkspace(request: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a workplace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CreateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>body?</code> | <code>[WorkspacesRequest](src/models/workspaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createWorkspace(request)`

- **OnSuccess**: <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteComponentType(request: Workspaces.DeleteComponentTypeRequest, options?: RequestOptions): ApiPromise&lt;DeleteComponentTypeResponse, Workspaces.DeleteComponentTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a component type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteComponentType({
    workspaceId: "some example string",
    componentTypeId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteComponentTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteComponentTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteComponentType({ workspaceId: "some example string", componentTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteComponentTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the component type. |
| <code>componentTypeId</code> | <code>string</code> | The ID of the component type to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteComponentType(request)`

- **OnSuccess**: <code>[DeleteComponentTypeResponse](src/models/delete-component-type-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteComponentTypeError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteComponentType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteComponentTypeResponse, Workspaces.DeleteComponentTypeError&gt;</code>, with `result.value` of type <code>[DeleteComponentTypeResponse](src/models/delete-component-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEntity(request: Workspaces.DeleteEntityRequest, options?: RequestOptions): ApiPromise&lt;DeleteEntityResponse, Workspaces.DeleteEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteEntity({
    workspaceId: "some example string",
    entityId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteEntity({ workspaceId: "some example string", entityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the entity to delete. |
| <code>entityId</code> | <code>string</code> | The ID of the entity to delete. |
| <code>isRecursive?</code> | <code>boolean</code> | A Boolean value that specifies whether the operation deletes child entities. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteEntity(request)`

- **OnSuccess**: <code>[DeleteEntityResponse](src/models/delete-entity-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteEntityError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteEntityResponse, Workspaces.DeleteEntityError&gt;</code>, with `result.value` of type <code>[DeleteEntityResponse](src/models/delete-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScene(request: Workspaces.DeleteSceneRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Workspaces.DeleteSceneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a scene.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteScene({
    workspaceId: "some example string",
    sceneId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteSceneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteScene({ workspaceId: "some example string", sceneId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>sceneId</code> | <code>string</code> | The ID of the scene to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteScene(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Workspaces.DeleteSceneError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteScene(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Workspaces.DeleteSceneError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSyncJob2(request: Workspaces.DeleteSyncJob2Request, options?: RequestOptions): ApiPromise&lt;DeleteSyncJobResponse, Workspaces.DeleteSyncJob2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the SyncJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteSyncJob2({
    workspaceId: "some example string",
    syncSource: "some example string",
  });
  // TODO: Handle 'response' of type DeleteSyncJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteSyncJob2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteSyncJob2({ workspaceId: "some example string", syncSource: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSyncJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace ID. |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSource is SITEWISE . |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteSyncJob2(request)`

- **OnSuccess**: <code>[DeleteSyncJobResponse](src/models/delete-sync-job-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteSyncJob2Error](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteSyncJob2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSyncJobResponse, Workspaces.DeleteSyncJob2Error&gt;</code>, with `result.value` of type <code>[DeleteSyncJobResponse](src/models/delete-sync-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type DeleteWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.deleteWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteWorkspace(request)`

- **OnSuccess**: <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComponentType(request: Workspaces.GetComponentTypeRequest, options?: RequestOptions): ApiPromise&lt;GetComponentTypeResponse, Workspaces.GetComponentTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a component type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getComponentType({
    workspaceId: "some example string",
    componentTypeId: "some example string",
  });
  // TODO: Handle 'response' of type GetComponentTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetComponentTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .getComponentType({ workspaceId: "some example string", componentTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetComponentTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the component type. |
| <code>componentTypeId</code> | <code>string</code> | The ID of the component type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getComponentType(request)`

- **OnSuccess**: <code>[GetComponentTypeResponse](src/models/get-component-type-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetComponentTypeError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getComponentType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetComponentTypeResponse, Workspaces.GetComponentTypeError&gt;</code>, with `result.value` of type <code>[GetComponentTypeResponse](src/models/get-component-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEntity(request: Workspaces.GetEntityRequest, options?: RequestOptions): ApiPromise&lt;GetEntityResponse, Workspaces.GetEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getEntity({
    workspaceId: "some example string",
    entityId: "some example string",
  });
  // TODO: Handle 'response' of type GetEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .getEntity({ workspaceId: "some example string", entityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>entityId</code> | <code>string</code> | The ID of the entity. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getEntity(request)`

- **OnSuccess**: <code>[GetEntityResponse](src/models/get-entity-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetEntityError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEntityResponse, Workspaces.GetEntityError&gt;</code>, with `result.value` of type <code>[GetEntityResponse](src/models/get-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPropertyValue(request: Workspaces.GetPropertyValueRequest, options?: RequestOptions): ApiPromise&lt;GetPropertyValueResponse, Workspaces.GetPropertyValueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the property values for a component, component type, entity, or workspace. You must specify a value for either componentName, componentTypeId, entityId, or workspaceId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getPropertyValue({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type GetPropertyValueResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetPropertyValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.getPropertyValue({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPropertyValueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace whose values the operation returns. |
| <code>body?</code> | <code>[WorkspacesEntityPropertiesValueRequest](src/models/workspaces-entity-properties-value-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getPropertyValue(request)`

- **OnSuccess**: <code>[GetPropertyValueResponse](src/models/get-property-value-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetPropertyValueError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getPropertyValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPropertyValueResponse, Workspaces.GetPropertyValueError&gt;</code>, with `result.value` of type <code>[GetPropertyValueResponse](src/models/get-property-value-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPropertyValueHistory(request: Workspaces.GetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise&lt;GetPropertyValueHistoryResponse, Workspaces.GetPropertyValueHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the history of a time series property value for a component, component type, entity, or workspace. You must specify a value for workspaceId. For entity-specific queries, specify values for componentName and entityId. For cross-entity quries, specify a value for componentTypeId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getPropertyValueHistory({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type GetPropertyValueHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetPropertyValueHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .getPropertyValueHistory({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPropertyValueHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>body?</code> | <code>[WorkspacesEntityPropertiesHistoryRequest](src/models/workspaces-entity-properties-history-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getPropertyValueHistory(request)`

- **OnSuccess**: <code>[GetPropertyValueHistoryResponse](src/models/get-property-value-history-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetPropertyValueHistoryError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getPropertyValueHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPropertyValueHistoryResponse, Workspaces.GetPropertyValueHistoryError&gt;</code>, with `result.value` of type <code>[GetPropertyValueHistoryResponse](src/models/get-property-value-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScene(request: Workspaces.GetSceneRequest, options?: RequestOptions): ApiPromise&lt;GetSceneResponse, Workspaces.GetSceneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a scene.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getScene({
    workspaceId: "some example string",
    sceneId: "some example string",
  });
  // TODO: Handle 'response' of type GetSceneResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetSceneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .getScene({ workspaceId: "some example string", sceneId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSceneResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the scene. |
| <code>sceneId</code> | <code>string</code> | The ID of the scene. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getScene(request)`

- **OnSuccess**: <code>[GetSceneResponse](src/models/get-scene-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetSceneError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getScene(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSceneResponse, Workspaces.GetSceneError&gt;</code>, with `result.value` of type <code>[GetSceneResponse](src/models/get-scene-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkspace(request: Workspaces.GetWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;GetWorkspaceResponse, Workspaces.GetWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type GetWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.getWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getWorkspace(request)`

- **OnSuccess**: <code>[GetWorkspaceResponse](src/models/get-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.GetWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkspaceResponse, Workspaces.GetWorkspaceError&gt;</code>, with `result.value` of type <code>[GetWorkspaceResponse](src/models/get-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponentTypes(request: Workspaces.ListComponentTypesRequest, options?: RequestOptions): ApiPromise&lt;ListComponentTypesResponse, Workspaces.ListComponentTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all component types in a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listComponentTypes({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListComponentTypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListComponentTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .listComponentTypes({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentTypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>body?</code> | <code>[WorkspacesComponentTypesListRequest](src/models/workspaces-component-types-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listComponentTypes(request)`

- **OnSuccess**: <code>[ListComponentTypesResponse](src/models/list-component-types-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListComponentTypesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listComponentTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentTypesResponse, Workspaces.ListComponentTypesError&gt;</code>, with `result.value` of type <code>[ListComponentTypesResponse](src/models/list-component-types-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntities(request: Workspaces.ListEntitiesRequest, options?: RequestOptions): ApiPromise&lt;ListEntitiesResponse, Workspaces.ListEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all entities in a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listEntities({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListEntitiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listEntities({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEntitiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>body?</code> | <code>[WorkspacesEntitiesListRequest](src/models/workspaces-entities-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listEntities(request)`

- **OnSuccess**: <code>[ListEntitiesResponse](src/models/list-entities-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListEntitiesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEntitiesResponse, Workspaces.ListEntitiesError&gt;</code>, with `result.value` of type <code>[ListEntitiesResponse](src/models/list-entities-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScenes(request: Workspaces.ListScenesRequest, options?: RequestOptions): ApiPromise&lt;ListScenesResponse, Workspaces.ListScenesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all scenes in a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listScenes({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListScenesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListScenesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listScenes({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListScenesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the scenes. |
| <code>body?</code> | <code>[WorkspacesScenesListRequest](src/models/workspaces-scenes-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listScenes(request)`

- **OnSuccess**: <code>[ListScenesResponse](src/models/list-scenes-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListScenesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listScenes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListScenesResponse, Workspaces.ListScenesError&gt;</code>, with `result.value` of type <code>[ListScenesResponse](src/models/list-scenes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSyncJobs(request: Workspaces.ListSyncJobsRequest, options?: RequestOptions): ApiPromise&lt;ListSyncJobsResponse, Workspaces.ListSyncJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all SyncJobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listSyncJobs({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListSyncJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListSyncJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listSyncJobs({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSyncJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the sync job. |
| <code>body?</code> | <code>[WorkspacesSyncJobsListRequest](src/models/workspaces-sync-jobs-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listSyncJobs(request)`

- **OnSuccess**: <code>[ListSyncJobsResponse](src/models/list-sync-jobs-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListSyncJobsError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listSyncJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSyncJobsResponse, Workspaces.ListSyncJobsError&gt;</code>, with `result.value` of type <code>[ListSyncJobsResponse](src/models/list-sync-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSyncResources(request: Workspaces.ListSyncResourcesRequest, options?: RequestOptions): ApiPromise&lt;ListSyncResourcesResponse, Workspaces.ListSyncResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the sync resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listSyncResources({
    workspaceId: "some example string",
    syncSource: "some example string",
  });
  // TODO: Handle 'response' of type ListSyncResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListSyncResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .listSyncResources({ workspaceId: "some example string", syncSource: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSyncResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the sync job. |
| <code>syncSource</code> | <code>string</code> | The sync source. Currently the only supported syncSource is SITEWISE . |
| <code>body?</code> | <code>[WorkspacesSyncJobsResourcesListRequest](src/models/workspaces-sync-jobs-resources-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listSyncResources(request)`

- **OnSuccess**: <code>[ListSyncResourcesResponse](src/models/list-sync-resources-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListSyncResourcesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listSyncResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSyncResourcesResponse, Workspaces.ListSyncResourcesError&gt;</code>, with `result.value` of type <code>[ListSyncResourcesResponse](src/models/list-sync-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComponentType(request: Workspaces.UpdateComponentTypeRequest, options?: RequestOptions): ApiPromise&lt;UpdateComponentTypeResponse, Workspaces.UpdateComponentTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information in a component type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateComponentType({
    workspaceId: "some example string",
    componentTypeId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateComponentTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateComponentTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateComponentType({ workspaceId: "some example string", componentTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateComponentTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>componentTypeId</code> | <code>string</code> | The ID of the component type. |
| <code>body?</code> | <code>[WorkspacesComponentTypesRequestUpdateComponentType](src/models/workspaces-component-types-request-update-component-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateComponentType(request)`

- **OnSuccess**: <code>[UpdateComponentTypeResponse](src/models/update-component-type-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateComponentTypeError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateComponentType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateComponentTypeResponse, Workspaces.UpdateComponentTypeError&gt;</code>, with `result.value` of type <code>[UpdateComponentTypeResponse](src/models/update-component-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEntity(request: Workspaces.UpdateEntityRequest, options?: RequestOptions): ApiPromise&lt;UpdateEntityResponse, Workspaces.UpdateEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an entity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateEntity({
    workspaceId: "some example string",
    entityId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateEntity({ workspaceId: "some example string", entityId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the entity. |
| <code>entityId</code> | <code>string</code> | The ID of the entity. |
| <code>body?</code> | <code>[WorkspacesEntitiesRequestUpdateEntity](src/models/workspaces-entities-request-update-entity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateEntity(request)`

- **OnSuccess**: <code>[UpdateEntityResponse](src/models/update-entity-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateEntityError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEntityResponse, Workspaces.UpdateEntityError&gt;</code>, with `result.value` of type <code>[UpdateEntityResponse](src/models/update-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScene(request: Workspaces.UpdateSceneRequest, options?: RequestOptions): ApiPromise&lt;UpdateSceneResponse, Workspaces.UpdateSceneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a scene.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateScene({
    workspaceId: "some example string",
    sceneId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateSceneResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateSceneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateScene({ workspaceId: "some example string", sceneId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSceneResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace that contains the scene. |
| <code>sceneId</code> | <code>string</code> | The ID of the scene. |
| <code>body?</code> | <code>[WorkspacesScenesRequestUpdateScene](src/models/workspaces-scenes-request-update-scene.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateScene(request)`

- **OnSuccess**: <code>[UpdateSceneResponse](src/models/update-scene-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateSceneError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateScene(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSceneResponse, Workspaces.UpdateSceneError&gt;</code>, with `result.value` of type <code>[UpdateSceneResponse](src/models/update-scene-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type UpdateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.updateWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace. |
| <code>body?</code> | <code>[WorkspacesRequestUpdateWorkspace](src/models/workspaces-request-update-workspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspace(request)`

- **OnSuccess**: <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code>, with `result.value` of type <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkspacesList

> Source: [WorkspacesList](src/resources/workspaces-list.ts)

<details>
<summary><code>listWorkspaces(request?: WorkspacesList.ListWorkspacesRequest, options?: RequestOptions): ApiPromise&lt;ListWorkspacesResponse, WorkspacesList.ListWorkspacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about workspaces in the current account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspacesList.listWorkspaces();
  // TODO: Handle 'response' of type ListWorkspacesResponse
} catch (err) {
  // TODO: Handle 'err' of type WorkspacesList.ListWorkspacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspacesList.listWorkspaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkspacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[WorkspacesListRequest](src/models/workspaces-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspacesList.listWorkspaces(request)`

- **OnSuccess**: <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: throws <code>[WorkspacesList.ListWorkspacesError](src/resources/workspaces-list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspacesList.listWorkspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkspacesResponse, WorkspacesList.ListWorkspacesError&gt;</code>, with `result.value` of type <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotTwinmakerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

