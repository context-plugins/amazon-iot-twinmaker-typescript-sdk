import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterByAssetModelSchema, type FilterByAssetModel } from "./filter-by-asset-model.js";
import { filterByAssetSchema, type FilterByAsset } from "./filter-by-asset.js";

/** Exactly one member is set. */
export type IotSiteWiseSourceConfigurationFilter = {
  filterByAssetModel?: FilterByAssetModel;
  filterByAsset?: FilterByAsset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotSiteWiseSourceConfigurationFilterSchema: Schema<IotSiteWiseSourceConfigurationFilter> =
  s.object<IotSiteWiseSourceConfigurationFilter>(
    {
      filterByAssetModel: s.optional(s.lazy(() => filterByAssetModelSchema)),
      filterByAsset: s.optional(s.lazy(() => filterByAssetSchema)),
    },
    { additionalProperties: s.json() },
  );
