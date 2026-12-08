import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterByAsset = {
  /** Filter by asset Id. */
  assetId?: string;
  /** The external-Id property of an asset. */
  assetExternalId?: string;
  /** Includes sub-assets.[need description hekp for this] */
  includeOffspring?: boolean;
  /** Boolean to include the asset model. */
  includeAssetModel?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterByAssetSchema: Schema<FilterByAsset> = s.object<FilterByAsset>(
  {
    assetId: s.optional(s.string()),
    assetExternalId: s.optional(s.string()),
    includeOffspring: s.optional(s.boolean()),
    includeAssetModel: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
