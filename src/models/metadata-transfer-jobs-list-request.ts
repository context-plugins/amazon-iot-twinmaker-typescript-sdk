import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listMetadataTransferJobsFilterSchema,
  type ListMetadataTransferJobsFilter,
} from "./list-metadata-transfer-jobs-filter.js";

export type MetadataTransferJobsListRequest = {
  /** The metadata transfer job's source type. */
  sourceType: string;
  /** The metadata transfer job's destination type. */
  destinationType: string;
  /** An object that filters metadata transfer jobs. */
  filters?: ListMetadataTransferJobsFilter[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return at one time. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataTransferJobsListRequestSchema: Schema<MetadataTransferJobsListRequest> =
  s.object<MetadataTransferJobsListRequest>(
    {
      sourceType: s.string(),
      destinationType: s.string(),
      filters: s.optional(s.array(s.lazy(() => listMetadataTransferJobsFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
