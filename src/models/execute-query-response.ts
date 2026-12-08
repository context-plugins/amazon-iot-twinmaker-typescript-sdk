import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnDescriptionSchema, type ColumnDescription } from "./column-description.js";
import { rowSchema, type Row } from "./row.js";

export type ExecuteQueryResponse = {
  /** A list of ColumnDescription objects. */
  columnDescriptions?: ColumnDescription[];
  /** Represents a single row in the query results. */
  rows?: Row[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeQueryResponseSchema: Schema<ExecuteQueryResponse> = s.object<ExecuteQueryResponse>(
  {
    columnDescriptions: s.optional(s.array(s.lazy(() => columnDescriptionSchema))),
    rows: s.optional(s.array(s.lazy(() => rowSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
