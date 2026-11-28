CREATE TABLE `paid_consultations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientName` varchar(200) NOT NULL,
	`clientEmail` varchar(320) NOT NULL,
	`service` varchar(100) NOT NULL,
	`consultationTime` bigint NOT NULL,
	`durationMinutes` int NOT NULL DEFAULT 30,
	`amountCents` int NOT NULL DEFAULT 5000,
	`stripePaymentIntentId` varchar(255) NOT NULL,
	`paymentStatus` enum('pending','succeeded','failed') NOT NULL DEFAULT 'pending',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `paid_consultations_id` PRIMARY KEY(`id`),
	CONSTRAINT `paid_consultations_stripePaymentIntentId_unique` UNIQUE(`stripePaymentIntentId`)
);
