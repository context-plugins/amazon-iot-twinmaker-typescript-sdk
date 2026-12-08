import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterByComponentTypeSchema, type FilterByComponentType } from "./filter-by-component-type.js";
import { filterByEntitySchema, type FilterByEntity } from "./filter-by-entity.js";

/** Exactly one member is set. */
export type IotTwinMakerSourceConfigurationFilter = {
  filterByComponentType?: FilterByComponentType;
  filterByEntity?: FilterByEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotTwinMakerSourceConfigurationFilterSchema: Schema<IotTwinMakerSourceConfigurationFilter> =
  s.object<IotTwinMakerSourceConfigurationFilter>(
    {
      filterByComponentType: s.optional(s.lazy(() => filterByComponentTypeSchema)),
      filterByEntity: s.optional(s.lazy(() => filterByEntitySchema)),
    },
    { additionalProperties: s.json() },
  );
