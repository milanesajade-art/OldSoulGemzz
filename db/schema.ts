import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const analyticsEvents = sqliteTable(
  "analytics_events",
  {
    id: text("id").primaryKey(),
    occurredAt: integer("occurred_at").notNull(),
    sessionId: text("session_id").notNull(),
    eventName: text("event_name").notNull(),
    path: text("path").notNull(),
    productId: text("product_id"),
    productName: text("product_name"),
    variant: text("variant"),
    valueCents: integer("value_cents"),
    itemCount: integer("item_count"),
    source: text("source"),
    medium: text("medium"),
    campaign: text("campaign"),
    referrer: text("referrer"),
    device: text("device"),
  },
  (table) => [
    index("analytics_events_occurred_at_idx").on(table.occurredAt),
    index("analytics_events_event_name_idx").on(table.eventName),
    index("analytics_events_session_id_idx").on(table.sessionId),
  ],
);

export const fineJewelryInterest = sqliteTable(
  "fine_jewelry_interest",
  {
    id: text("id").primaryKey(),
    createdAt: integer("created_at").notNull(),
    updatedAt: integer("updated_at").notNull(),
    firstName: text("first_name"),
    email: text("email").notNull().unique(),
    interestType: text("interest_type").notNull(),
    designId: text("design_id"),
    ringSize: text("ring_size"),
    jewelryType: text("jewelry_type"),
    goldPurity: text("gold_purity"),
    goldColor: text("gold_color"),
    stoneType: text("stone_type"),
    stoneCut: text("stone_cut"),
    budgetRange: text("budget_range"),
    note: text("note"),
    source: text("source"),
    medium: text("medium"),
    campaign: text("campaign"),
  },
  (table) => [index("fine_jewelry_interest_created_at_idx").on(table.createdAt)],
);
