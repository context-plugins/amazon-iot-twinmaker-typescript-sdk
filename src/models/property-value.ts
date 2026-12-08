import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataValueSchema, type DataValue } from "./data-value.js";

export type PropertyValue = {
  /** The timestamp of a value for a time series property. */
  timestamp?: Date;
  value: DataValue;
  /**
   * ISO8601 DateTime of a value for a time series property. The time for when the property value
   * was recorded in ISO 8601 format: YYYY-MM-DDThh:mm:ss[.SSSSSSSSS][Z/±HH:mm]. [YYYY]: year [MM]:
   * month [DD]: day [hh]: hour [mm]: minute [ss]: seconds [.SSSSSSSSS]: additional precision, where
   * precedence is maintained. For example: [.573123] is equal to 573123000 nanoseconds. Z: default
   * timezone UTC ± HH:mm: time zone offset in Hours and Minutes. Required sub-fields:
   * YYYY-MM-DDThh:mm:ss and [Z/±HH:mm]
   */
  time?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValueSchema: Schema<PropertyValue> = s.object<PropertyValue>(
  {
    timestamp: s.optional(s.dateTime()),
    value: dataValueSchema,
    time: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
