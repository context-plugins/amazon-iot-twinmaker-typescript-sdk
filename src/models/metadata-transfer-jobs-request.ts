import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import { sourceConfigurationSchema, type SourceConfiguration } from "./source-configuration.js";

export type MetadataTransferJobsRequest = {
  /** The metadata transfer job Id. */
  metadataTransferJobId?: string;
  /** The metadata transfer job description. */
  description?: string;
  /** The metadata transfer job sources. */
  sources: SourceConfiguration[];
  destination: DestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataTransferJobsRequestSchema: Schema<MetadataTransferJobsRequest> =
  s.object<MetadataTransferJobsRequest>(
    {
      metadataTransferJobId: s.optional(s.string()),
      description: s.optional(s.string()),
      sources: s.array(s.lazy(() => sourceConfigurationSchema)),
      destination: destinationConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
