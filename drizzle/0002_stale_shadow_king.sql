CREATE TABLE `case_activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`caseId` int NOT NULL,
	`type` enum('status_change','note','document_request','follow_up') NOT NULL,
	`content` text NOT NULL,
	`previousStatus` varchar(50),
	`newStatus` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `case_activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cases` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientName` varchar(200) NOT NULL,
	`clientEmail` varchar(320) NOT NULL,
	`clientPhone` varchar(30),
	`service` varchar(100) NOT NULL,
	`description` text,
	`status` enum('initial_consultation','documents_pending','in_progress','under_review','completed','closed') NOT NULL DEFAULT 'initial_consultation',
	`priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
	`notes` text,
	`inquiryId` int,
	`scheduleCronTaskUid` varchar(65),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `appointments` ADD `reminderSent` boolean DEFAULT false NOT NULL;