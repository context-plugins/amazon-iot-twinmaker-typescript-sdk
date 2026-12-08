import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataTransferJobStatusSchema,
  type MetadataTransferJobStatus,
} from "./metadata-transfer-job-status.js";

export type CreateMetadataTransferJobResponse = {
  /** The metadata transfer job Id. */
  metadataTransferJobId: string;
  /** The metadata transfer job ARN. */
  arn: string;
  /** The The metadata transfer job creation DateTime property. */
  creationDateTime: Date;
  status: MetadataTransferJobStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMetadataTransferJobResponseSchema: Schema<CreateMetadataTransferJobResponse> =
  s.object<CreateMetadataTransferJobResponse>(
    {
      metadataTransferJobId: s.string(),
      arn: s.string(),
      creationDateTime: s.dateTime(),
      status: metadataTransferJobStatusSchema,
    },
    { additionalProperties: s.json() },
  );
