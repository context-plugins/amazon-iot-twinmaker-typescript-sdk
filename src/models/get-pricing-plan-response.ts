import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingPlanSchema, type PricingPlan } from "./pricing-plan.js";

export type GetPricingPlanResponse = {
  currentPricingPlan: PricingPlan;
  pendingPricingPlan?: PricingPlan;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPricingPlanResponseSchema: Schema<GetPricingPlanResponse> = s.object<GetPricingPlanResponse>(
  {
    currentPricingPlan: pricingPlanSchema,
    pendingPricingPlan: s.optional(s.lazy(() => pricingPlanSchema)),
  },
  { additionalProperties: s.json() },
);
