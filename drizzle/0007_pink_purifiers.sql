CREATE TABLE `signing_accesses` (
	`id` varchar(36) NOT NULL,
	`tokenHash` varchar(64) NOT NULL,
	`accessCodeHash` varchar(64) NOT NULL,
	`destinationUrl` text NOT NULL,
	`status` enum('active','expired','revoked') NOT NULL DEFAULT 'active',
	`expiresAt` timestamp NOT NULL,
	`firstOpenedAt` timestamp,
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `signing_accesses_id` PRIMARY KEY(`id`),
	CONSTRAINT `signing_accesses_tokenHash_unique` UNIQUE(`tokenHash`),
	CONSTRAINT `signing_accesses_accessCodeHash_unique` UNIQUE(`accessCodeHash`)
);
