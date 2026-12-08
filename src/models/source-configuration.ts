import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iotSiteWiseSourceConfigurationSchema,
  type IotSiteWiseSourceConfiguration,
} from "./iot-site-wise-source-configuration.js";
import {
  iotTwinMakerSourceConfigurationSchema,
  type IotTwinMakerSourceConfiguration,
} from "./iot-twin-maker-source-configuration.js";
import { s3SourceConfigurationSchema, type S3SourceConfiguration } from "./s3-source-configuration.js";

export type SourceConfiguration = {
  /** The source configuration type. */
  type: string;
  s3Configuration?: S3SourceConfiguration;
  iotSiteWiseConfiguration?: IotSiteWiseSourceConfiguration;
  iotTwinMakerConfiguration?: IotTwinMakerSourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceConfigurationSchema: Schema<SourceConfiguration> = s.object<SourceConfiguration>(
  {
    type: s.string(),
    s3Configuration: s.optional(s.lazy(() => s3SourceConfigurationSchema)),
    iotSiteWiseConfiguration: s.optional(s.lazy(() => iotSiteWiseSourceConfigurationSchema)),
    iotTwinMakerConfiguration: s.optional(s.lazy(() => iotTwinMakerSourceConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
