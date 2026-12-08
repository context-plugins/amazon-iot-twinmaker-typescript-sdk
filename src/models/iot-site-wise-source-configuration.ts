import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iotSiteWiseSourceConfigurationFilterSchema,
  type IotSiteWiseSourceConfigurationFilter,
} from "./iot-site-wise-source-configuration-filter.js";

export type IotSiteWiseSourceConfiguration = {
  /** The AWS IoT SiteWise soucre configuration filters. */
  filters?: IotSiteWiseSourceConfigurationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotSiteWiseSourceConfigurationSchema: Schema<IotSiteWiseSourceConfiguration> =
  s.object<IotSiteWiseSourceConfiguration>(
    {
      filters: s.optional(s.array(s.lazy(() => iotSiteWiseSourceConfigurationFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
