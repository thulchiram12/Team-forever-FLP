import {
  pgTable,
  text,
  integer,
  timestamp,
  doublePrecision,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const responsesTable = pgTable(
  "responses",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    enrollments: integer("enrollments").notNull(),
    confirmations: integer("confirmations").notNull(),
    calls: integer("calls").notNull(),
    score: doublePrecision("score").notNull(),
    date: text("date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    userDateIdx: uniqueIndex("responses_user_date_idx").on(t.userId, t.date),
  }),
);

export type ResponseRow = typeof responsesTable.$inferSelect;
export type InsertResponse = typeof responsesTable.$inferInsert;
