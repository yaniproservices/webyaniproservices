ALTER TABLE `signing_accesses` MODIFY COLUMN `expiresAt` timestamp;--> statement-breakpoint
ALTER TABLE `signing_accesses` ADD `accessWindowMinutes` int;
ALTER TABLE `signing_accesses` MODIFY COLUMN `expiresAt` timestamp NULL;
