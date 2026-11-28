CREATE TABLE `site_monitor_status` (
	`id` int AUTO_INCREMENT NOT NULL,
	`scope` varchar(64) NOT NULL,
	`status` enum('healthy','degraded','down') NOT NULL DEFAULT 'healthy',
	`fingerprint` varchar(64),
	`lastAlertedFingerprint` varchar(64),
	`score` int NOT NULL DEFAULT 100,
	`details` text,
	`lastCheckedAt` timestamp,
	`lastAlertedAt` timestamp,
	`lastReportedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_monitor_status_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_monitor_status_scope_unique` UNIQUE(`scope`)
);
