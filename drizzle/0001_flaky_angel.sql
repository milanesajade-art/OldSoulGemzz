CREATE TABLE `fine_jewelry_interest` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`first_name` text,
	`email` text NOT NULL,
	`interest_type` text NOT NULL,
	`design_id` text,
	`ring_size` text,
	`budget_range` text,
	`note` text,
	`source` text,
	`medium` text,
	`campaign` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `fine_jewelry_interest_email_unique` ON `fine_jewelry_interest` (`email`);--> statement-breakpoint
CREATE INDEX `fine_jewelry_interest_created_at_idx` ON `fine_jewelry_interest` (`created_at`);