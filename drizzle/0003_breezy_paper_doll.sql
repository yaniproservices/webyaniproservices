CREATE TABLE `reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientName` varchar(200) NOT NULL,
	`clientEmail` varchar(320) NOT NULL,
	`rating` int NOT NULL,
	`title` varchar(200) NOT NULL,
	`content` text NOT NULL,
	`service` varchar(100),
	`approved` boolean NOT NULL DEFAULT false,
	`caseId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reviews_id` PRIMARY KEY(`id`)
);
