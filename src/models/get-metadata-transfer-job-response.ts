import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import {
  metadataTransferJobProgressSchema,
  type MetadataTransferJobProgress,
} from "./metadata-transfer-job-progress.js";
import {
  metadataTransferJobStatusSchema,
  type MetadataTransferJobStatus,
} from "./metadata-transfer-job-status.js";
import { sourceConfigurationSchema, type SourceConfiguration } from "./source-configuration.js";

export type GetMetadataTransferJobResponse = {
  /** The metadata transfer job Id. */
  metadataTransferJobId: string;
  /** The metadata transfer job ARN. */
  arn: string;
  /** The metadata transfer job description. */
  description?: string;
  /** The metadata transfer job's sources. */
  sources: SourceConfiguration[];
  destination: DestinationConfiguration;
  /** The metadata transfer job's role. */
  metadataTransferJobRole: string;
  /** The metadata transfer job's report URL. */
  reportUrl?: string;
  /** The metadata transfer job's creation DateTime property. */
  creationDateTime: Date;
  /** The metadata transfer job's update DateTime property. */
  updateDateTime: Date;
  status: MetadataTransferJobStatus;
  progress?: MetadataTransferJobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetadataTransferJobResponseSchema: Schema<GetMetadataTransferJobResponse> =
  s.object<GetMetadataTransferJobResponse>(
    {
      metadataTransferJobId: s.string(),
      arn: s.string(),
      description: s.optional(s.string()),
      sources: s.array(s.lazy(() => sourceConfigurationSchema)),
      destination: destinationConfigurationSchema,
      metadataTransferJobRole: s.string(),
      reportUrl: s.optional(s.string()),
      creationDateTime: s.dateTime(),
      updateDateTime: s.dateTime(),
      status: metadataTransferJobStatusSchema,
      progress: s.optional(s.lazy(() => metadataTransferJobProgressSchema)),
    },
    { additionalProperties: s.json() },
  );
