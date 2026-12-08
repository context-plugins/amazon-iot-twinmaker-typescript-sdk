import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataTransferJobProgressSchema,
  type MetadataTransferJobProgress,
} from "./metadata-transfer-job-progress.js";
import {
  metadataTransferJobStatusSchema,
  type MetadataTransferJobStatus,
} from "./metadata-transfer-job-status.js";

export type CancelMetadataTransferJobResponse = {
  /** The metadata transfer job Id. */
  metadataTransferJobId: string;
  /** The metadata transfer job ARN. */
  arn: string;
  /** Used to update the DateTime property. */
  updateDateTime: Date;
  status: MetadataTransferJobStatus;
  progress?: MetadataTransferJobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelMetadataTransferJobResponseSchema: Schema<CancelMetadataTransferJobResponse> =
  s.object<CancelMetadataTransferJobResponse>(
    {
      metadataTransferJobId: s.string(),
      arn: s.string(),
      updateDateTime: s.dateTime(),
      status: metadataTransferJobStatusSchema,
      progress: s.optional(s.lazy(() => metadataTransferJobProgressSchema)),
    },
    { additionalProperties: s.json() },
  );
