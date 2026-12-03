CREATE TABLE `analytics_events` (
	`id` text PRIMARY KEY NOT NULL,
	`occurred_at` integer NOT NULL,
	`session_id` text NOT NULL,
	`event_name` text NOT NULL,
	`path` text NOT NULL,
	`product_id` text,
	`product_name` text,
	`variant` text,
	`value_cents` integer,
	`item_count` integer,
	`source` text,
	`medium` text,
	`campaign` text,
	`referrer` text,
	`device` text
);
--> statement-breakpoint
CREATE INDEX `analytics_events_occurred_at_idx` ON `analytics_events` (`occurred_at`);--> statement-breakpoint
CREATE INDEX `analytics_events_event_name_idx` ON `analytics_events` (`event_name`);--> statement-breakpoint
CREATE INDEX `analytics_events_session_id_idx` ON `analytics_events` (`session_id`);