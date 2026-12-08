import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterByAssetModel = {
  /** The asset model Id. */
  assetModelId?: string;
  /** The external-Id property of an asset model. */
  assetModelExternalId?: string;
  /** Include asset offspring. [need desc.] */
  includeOffspring?: boolean;
  /** Bolean to include assets. */
  includeAssets?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterByAssetModelSchema: Schema<FilterByAssetModel> = s.object<FilterByAssetModel>(
  {
    assetModelId: s.optional(s.string()),
    assetModelExternalId: s.optional(s.string()),
    includeOffspring: s.optional(s.boolean()),
    includeAssets: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
