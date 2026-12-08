import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bundleInformationSchema, type BundleInformation } from "./bundle-information.js";

export type PricingPlan = {
  /** The billable entity count. */
  billableEntityCount?: number;
  bundleInformation?: BundleInformation;
  /** The effective date and time of the pricing plan. */
  effectiveDateTime: Date;
  /** The pricing mode. */
  pricingMode: string;
  /** The set date and time for updating a pricing plan. */
  updateDateTime: Date;
  /** The update reason for changing a pricing plan. */
  updateReason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingPlanSchema: Schema<PricingPlan> = s.object<PricingPlan>(
  {
    billableEntityCount: s.optional(s.int()),
    bundleInformation: s.optional(s.lazy(() => bundleInformationSchema)),
    effectiveDateTime: s.dateTime(),
    pricingMode: s.string(),
    updateDateTime: s.dateTime(),
    updateReason: s.string(),
  },
  { additionalProperties: s.json() },
);
