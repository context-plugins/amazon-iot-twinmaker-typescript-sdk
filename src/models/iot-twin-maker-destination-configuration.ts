import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IotTwinMakerDestinationConfiguration = {
  /** The IoT TwinMaker workspace. */
  workspace: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotTwinMakerDestinationConfigurationSchema: Schema<IotTwinMakerDestinationConfiguration> =
  s.object<IotTwinMakerDestinationConfiguration>(
    {
      workspace: s.string(),
    },
    { additionalProperties: s.json() },
  );
