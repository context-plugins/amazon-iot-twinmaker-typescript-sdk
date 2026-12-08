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

export type MetadataTransferJobSummary = {
  /** The metadata transfer job summary Id. */
  metadataTransferJobId: string;
  /** The metadata transfer job summary ARN. */
  arn: string;
  /** The metadata transfer job summary creation DateTime object. */
  creationDateTime: Date;
  /** The metadata transfer job summary update DateTime object */
  updateDateTime: Date;
  status: MetadataTransferJobStatus;
  progress?: MetadataTransferJobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataTransferJobSummarySchema: Schema<MetadataTransferJobSummary> =
  s.object<MetadataTransferJobSummary>(
    {
      metadataTransferJobId: s.string(),
      arn: s.string(),
      creationDateTime: s.dateTime(),
      updateDateTime: s.dateTime(),
      status: metadataTransferJobStatusSchema,
      progress: s.optional(s.lazy(() => metadataTransferJobProgressSchema)),
    },
    { additionalProperties: s.json() },
  );
