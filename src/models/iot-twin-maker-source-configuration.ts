import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iotTwinMakerSourceConfigurationFilterSchema,
  type IotTwinMakerSourceConfigurationFilter,
} from "./iot-twin-maker-source-configuration-filter.js";

export type IotTwinMakerSourceConfiguration = {
  /** The IoT TwinMaker workspace. */
  workspace: string;
  /** The metadata transfer job AWS IoT TwinMaker source configuration filters. */
  filters?: IotTwinMakerSourceConfigurationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotTwinMakerSourceConfigurationSchema: Schema<IotTwinMakerSourceConfiguration> =
  s.object<IotTwinMakerSourceConfiguration>(
    {
      workspace: s.string(),
      filters: s.optional(s.array(s.lazy(() => iotTwinMakerSourceConfigurationFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
