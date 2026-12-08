import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BundleInformation = {
  /** The bundle names. */
  bundleNames: string[];
  /** The pricing tier. */
  pricingTier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bundleInformationSchema: Schema<BundleInformation> = s.object<BundleInformation>(
  {
    bundleNames: s.array(s.string()),
    pricingTier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
