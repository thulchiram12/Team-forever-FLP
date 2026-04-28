import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";

/**
 * A unified resource table for admin-managed content surfaced to users:
 *   kind     = "training" | "session" | "recording" | "ebook"
 *   category = sub-section within a kind, e.g.
 *      training: bootcamp | minimum-billings | combo | skill-trainings | achievers
 *      session : team-meetings | personal-meeting | one-to-one-meeting | achievers-club
 *      ebook   : personal-books | e-books
 *      recording: (single category, free-form)
 */
export const resourcesTable = pgTable(
  "resources",
  {
    id: text("id").primaryKey(),
    kind: text("kind").notNull(),
    category: text("category").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    link: text("link").notNull(),
    thumbnailUrl: text("thumbnail_url"),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    kindIdx: index("resources_kind_idx").on(t.kind),
    kindCategoryIdx: index("resources_kind_category_idx").on(t.kind, t.category),
  }),
);

export type Resource = typeof resourcesTable.$inferSelect;
export type InsertResource = typeof resourcesTable.$inferInsert;
