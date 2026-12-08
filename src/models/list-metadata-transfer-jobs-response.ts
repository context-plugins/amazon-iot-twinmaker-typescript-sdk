import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataTransferJobSummarySchema,
  type MetadataTransferJobSummary,
} from "./metadata-transfer-job-summary.js";

export type ListMetadataTransferJobsResponse = {
  /** The metadata transfer job summaries. */
  metadataTransferJobSummaries: MetadataTransferJobSummary[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetadataTransferJobsResponseSchema: Schema<ListMetadataTransferJobsResponse> =
  s.object<ListMetadataTransferJobsResponse>(
    {
      metadataTransferJobSummaries: s.array(s.lazy(() => metadataTransferJobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
