import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iotTwinMakerDestinationConfigurationSchema,
  type IotTwinMakerDestinationConfiguration,
} from "./iot-twin-maker-destination-configuration.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";

export type DestinationConfiguration = {
  /** The destination type. */
  type: string;
  s3Configuration?: S3DestinationConfiguration;
  iotTwinMakerConfiguration?: IotTwinMakerDestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigurationSchema: Schema<DestinationConfiguration> =
  s.object<DestinationConfiguration>(
    {
      type: s.string(),
      s3Configuration: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
      iotTwinMakerConfiguration: s.optional(s.lazy(() => iotTwinMakerDestinationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
