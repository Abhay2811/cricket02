-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NULL,
    `profilePicture` VARCHAR(191) NULL,
    `role` ENUM('SUPER_ADMIN', 'TEAM_OWNER', 'TEAM_ADMIN', 'CAPTAIN', 'PLAYER') NOT NULL DEFAULT 'PLAYER',
    `isEmailVerified` BOOLEAN NOT NULL DEFAULT false,
    `emailVerifyToken` VARCHAR(191) NULL,
    `resetPasswordToken` VARCHAR(191) NULL,
    `resetPasswordExpires` DATETIME(3) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `lastLogin` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    INDEX `users_email_idx`(`email`),
    INDEX `users_role_idx`(`role`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `teams` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NULL,
    `description` VARCHAR(191) NULL,
    `homeGround` VARCHAR(191) NULL,
    `city` VARCHAR(191) NULL,
    `state` VARCHAR(191) NULL,
    `country` VARCHAR(191) NOT NULL DEFAULT 'India',
    `contactNumber` VARCHAR(191) NULL,
    `ownerId` VARCHAR(191) NOT NULL,
    `captainId` VARCHAR(191) NULL,
    `viceCaptainId` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `teams_ownerId_idx`(`ownerId`),
    INDEX `teams_city_state_idx`(`city`, `state`),
    INDEX `teams_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `team_members` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `role` ENUM('OWNER', 'ADMIN', 'CAPTAIN', 'VICE_CAPTAIN', 'PLAYER') NOT NULL DEFAULT 'PLAYER',
    `joinedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `team_members_userId_idx`(`userId`),
    INDEX `team_members_teamId_idx`(`teamId`),
    INDEX `team_members_role_idx`(`role`),
    UNIQUE INDEX `team_members_userId_teamId_key`(`userId`, `teamId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `players` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `profilePicture` VARCHAR(191) NULL,
    `mobileNumber` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `dateOfBirth` DATETIME(3) NULL,
    `age` INTEGER NULL,
    `jerseyNumber` INTEGER NULL,
    `role` VARCHAR(191) NULL,
    `battingStyle` VARCHAR(191) NULL,
    `bowlingStyle` VARCHAR(191) NULL,
    `primarySkill` VARCHAR(191) NULL,
    `secondarySkill` VARCHAR(191) NULL,
    `status` ENUM('ACTIVE', 'INACTIVE', 'INJURED') NOT NULL DEFAULT 'ACTIVE',
    `matches` INTEGER NOT NULL DEFAULT 0,
    `runs` INTEGER NOT NULL DEFAULT 0,
    `highestScore` INTEGER NOT NULL DEFAULT 0,
    `ballsFaced` INTEGER NOT NULL DEFAULT 0,
    `average` DOUBLE NOT NULL DEFAULT 0,
    `strikeRate` DOUBLE NOT NULL DEFAULT 0,
    `wickets` INTEGER NOT NULL DEFAULT 0,
    `economy` DOUBLE NOT NULL DEFAULT 0,
    `bestBowling` VARCHAR(191) NULL,
    `fours` INTEGER NOT NULL DEFAULT 0,
    `sixes` INTEGER NOT NULL DEFAULT 0,
    `catches` INTEGER NOT NULL DEFAULT 0,
    `stumpings` INTEGER NOT NULL DEFAULT 0,
    `manOfTheMatch` INTEGER NOT NULL DEFAULT 0,
    `ballsBowled` INTEGER NOT NULL DEFAULT 0,
    `runsConceded` INTEGER NOT NULL DEFAULT 0,
    `maidens` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `players_teamId_idx`(`teamId`),
    INDEX `players_status_idx`(`status`),
    INDEX `players_role_idx`(`role`),
    INDEX `players_runs_idx`(`runs`),
    INDEX `players_wickets_idx`(`wickets`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `matches` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `opponentTeam` VARCHAR(191) NOT NULL,
    `matchDate` DATETIME(3) NOT NULL,
    `matchTime` VARCHAR(191) NULL,
    `ground` VARCHAR(191) NULL,
    `tournament` VARCHAR(191) NULL,
    `overs` INTEGER NOT NULL DEFAULT 20,
    `tossWinner` VARCHAR(191) NULL,
    `tossDecision` ENUM('BAT', 'BOWL', 'NULL') NULL,
    `status` ENUM('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED', 'ABANDONED', 'POSTPONED') NOT NULL DEFAULT 'SCHEDULED',
    `winner` VARCHAR(191) NULL,
    `teamScore` INTEGER NULL,
    `opponentScore` INTEGER NULL,
    `teamWickets` INTEGER NULL,
    `opponentWickets` INTEGER NULL,
    `resultMargin` VARCHAR(191) NULL,
    `isDraw` BOOLEAN NOT NULL DEFAULT false,
    `isAbandoned` BOOLEAN NOT NULL DEFAULT false,
    `notes` VARCHAR(191) NULL,
    `teamTotalOvers` DOUBLE NULL,
    `opponentTotalOvers` DOUBLE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `matches_teamId_idx`(`teamId`),
    INDEX `matches_matchDate_idx`(`matchDate`),
    INDEX `matches_status_idx`(`status`),
    INDEX `matches_opponentTeam_idx`(`opponentTeam`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `match_player_stats` (
    `id` VARCHAR(191) NOT NULL,
    `matchId` VARCHAR(191) NOT NULL,
    `playerId` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `runsScored` INTEGER NOT NULL DEFAULT 0,
    `ballsPlayed` INTEGER NOT NULL DEFAULT 0,
    `fours` INTEGER NOT NULL DEFAULT 0,
    `sixes` INTEGER NOT NULL DEFAULT 0,
    `isOut` BOOLEAN NOT NULL DEFAULT false,
    `dismissalType` VARCHAR(191) NULL,
    `battingPosition` INTEGER NULL,
    `oversBowled` DOUBLE NOT NULL DEFAULT 0,
    `maidens` INTEGER NOT NULL DEFAULT 0,
    `runsGiven` INTEGER NOT NULL DEFAULT 0,
    `wicketsTaken` INTEGER NOT NULL DEFAULT 0,
    `wicketsText` VARCHAR(191) NULL,
    `wides` INTEGER NOT NULL DEFAULT 0,
    `noBalls` INTEGER NOT NULL DEFAULT 0,
    `catches` INTEGER NOT NULL DEFAULT 0,
    `stumpings` INTEGER NOT NULL DEFAULT 0,
    `runOuts` INTEGER NOT NULL DEFAULT 0,
    `isManOfTheMatch` BOOLEAN NOT NULL DEFAULT false,

    INDEX `match_player_stats_matchId_idx`(`matchId`),
    INDEX `match_player_stats_playerId_idx`(`playerId`),
    INDEX `match_player_stats_teamId_idx`(`teamId`),
    UNIQUE INDEX `match_player_stats_matchId_playerId_key`(`matchId`, `playerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fund_records` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `month` INTEGER NOT NULL,
    `year` INTEGER NOT NULL,
    `amount` DOUBLE NOT NULL DEFAULT 0,
    `dueDate` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `fund_records_teamId_idx`(`teamId`),
    INDEX `fund_records_month_year_idx`(`month`, `year`),
    UNIQUE INDEX `fund_records_teamId_month_year_key`(`teamId`, `month`, `year`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payments` (
    `id` VARCHAR(191) NOT NULL,
    `fundRecordId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `amount` DOUBLE NOT NULL,
    `status` ENUM('PAID', 'PARTIAL', 'PENDING') NOT NULL DEFAULT 'PENDING',
    `paidAt` DATETIME(3) NULL,
    `dueDate` DATETIME(3) NULL,
    `paidBy` VARCHAR(191) NULL,
    `transactionId` VARCHAR(191) NULL,
    `notes` VARCHAR(191) NULL,
    `receivedById` VARCHAR(191) NULL,

    INDEX `payments_fundRecordId_idx`(`fundRecordId`),
    INDEX `payments_userId_idx`(`userId`),
    INDEX `payments_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `expenses` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `amount` DOUBLE NOT NULL,
    `date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `category` ENUM('BAT', 'BALL', 'JERSEY', 'GROUND_FEE', 'TOURNAMENT_FEE', 'TRANSPORT', 'REFRESHMENTS', 'MISCELLANEOUS') NOT NULL,
    `description` VARCHAR(191) NULL,
    `receiptImage` VARCHAR(191) NULL,
    `addedById` VARCHAR(191) NOT NULL,

    INDEX `expenses_teamId_idx`(`teamId`),
    INDEX `expenses_date_idx`(`date`),
    INDEX `expenses_category_idx`(`category`),
    INDEX `expenses_addedById_idx`(`addedById`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `notifications` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `type` ENUM('UPCOMING_MATCH', 'FUND_DUE_REMINDER', 'PAYMENT_RECEIVED', 'EXPENSE_ADDED', 'NEW_MATCH', 'NEW_PLAYER', 'MATCH_RESULT', 'GENERAL') NOT NULL DEFAULT 'GENERAL',
    `title` VARCHAR(191) NOT NULL,
    `message` VARCHAR(191) NOT NULL,
    `link` VARCHAR(191) NULL,
    `isRead` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `notifications_teamId_idx`(`teamId`),
    INDEX `notifications_userId_idx`(`userId`),
    INDEX `notifications_isRead_idx`(`isRead`),
    INDEX `notifications_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `transactions` (
    `id` VARCHAR(191) NOT NULL,
    `teamId` VARCHAR(191) NOT NULL,
    `type` ENUM('CREDIT', 'DEBIT') NOT NULL,
    `amount` DOUBLE NOT NULL,
    `description` VARCHAR(191) NULL,
    `referenceId` VARCHAR(191) NULL,
    `referenceType` VARCHAR(191) NULL,
    `balanceBefore` DOUBLE NOT NULL,
    `balanceAfter` DOUBLE NOT NULL,
    `createdById` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `transactions_teamId_idx`(`teamId`),
    INDEX `transactions_createdAt_idx`(`createdAt`),
    INDEX `transactions_type_idx`(`type`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `teams` ADD CONSTRAINT `teams_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `teams` ADD CONSTRAINT `teams_captainId_fkey` FOREIGN KEY (`captainId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `teams` ADD CONSTRAINT `teams_viceCaptainId_fkey` FOREIGN KEY (`viceCaptainId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `team_members` ADD CONSTRAINT `team_members_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `team_members` ADD CONSTRAINT `team_members_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `players` ADD CONSTRAINT `players_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matches` ADD CONSTRAINT `matches_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `match_player_stats` ADD CONSTRAINT `match_player_stats_matchId_fkey` FOREIGN KEY (`matchId`) REFERENCES `matches`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `match_player_stats` ADD CONSTRAINT `match_player_stats_playerId_fkey` FOREIGN KEY (`playerId`) REFERENCES `players`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fund_records` ADD CONSTRAINT `fund_records_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_fundRecordId_fkey` FOREIGN KEY (`fundRecordId`) REFERENCES `fund_records`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_receivedById_fkey` FOREIGN KEY (`receivedById`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expenses` ADD CONSTRAINT `expenses_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expenses` ADD CONSTRAINT `expenses_addedById_fkey` FOREIGN KEY (`addedById`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `notifications` ADD CONSTRAINT `notifications_teamId_fkey` FOREIGN KEY (`teamId`) REFERENCES `teams`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `notifications` ADD CONSTRAINT `notifications_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
