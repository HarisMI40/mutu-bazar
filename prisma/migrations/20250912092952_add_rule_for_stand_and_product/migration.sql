/*
  Warnings:

  - You are about to alter the column `role` on the `user` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(0))` to `Enum(EnumId(0))`.
  - A unique constraint covering the columns `[slug]` on the table `product` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[slug]` on the table `stand` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `product` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `account` DROP FOREIGN KEY `Account_userId_fkey`;

-- DropForeignKey
ALTER TABLE `authenticator` DROP FOREIGN KEY `Authenticator_userId_fkey`;

-- DropForeignKey
ALTER TABLE `product` DROP FOREIGN KEY `Product_standId_fkey`;

-- DropForeignKey
ALTER TABLE `session` DROP FOREIGN KEY `Session_userId_fkey`;

-- DropForeignKey
ALTER TABLE `stand` DROP FOREIGN KEY `Stand_ownerId_fkey`;

-- AlterTable
ALTER TABLE `product` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `user` MODIFY `role` ENUM('user', 'admin') NOT NULL DEFAULT 'user';

-- CreateIndex
CREATE UNIQUE INDEX `product_slug_key` ON `product`(`slug`);

-- CreateIndex
CREATE INDEX `product_category_idx` ON `product`(`category`);

-- CreateIndex
CREATE INDEX `product_slug_idx` ON `product`(`slug`);

-- CreateIndex
CREATE INDEX `product_price_idx` ON `product`(`price`);

-- CreateIndex
CREATE UNIQUE INDEX `stand_slug_key` ON `stand`(`slug`);

-- CreateIndex
CREATE INDEX `stand_slug_idx` ON `stand`(`slug`);

-- AddForeignKey
ALTER TABLE `stand` ADD CONSTRAINT `stand_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `product` ADD CONSTRAINT `product_standId_fkey` FOREIGN KEY (`standId`) REFERENCES `stand`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `account` ADD CONSTRAINT `account_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `authenticator` ADD CONSTRAINT `authenticator_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- RedefineIndex
CREATE UNIQUE INDEX `account_provider_providerAccountId_key` ON `account`(`provider`, `providerAccountId`);
DROP INDEX `Account_provider_providerAccountId_key` ON `account`;

-- RedefineIndex
CREATE INDEX `account_userId_idx` ON `account`(`userId`);
DROP INDEX `Account_userId_idx` ON `account`;

-- RedefineIndex
CREATE UNIQUE INDEX `account_userId_key` ON `account`(`userId`);
DROP INDEX `Account_userId_key` ON `account`;

-- RedefineIndex
CREATE UNIQUE INDEX `authenticator_credentialID_key` ON `authenticator`(`credentialID`);
DROP INDEX `Authenticator_credentialID_key` ON `authenticator`;

-- RedefineIndex
CREATE INDEX `product_standId_idx` ON `product`(`standId`);
DROP INDEX `Product_standId_fkey` ON `product`;

-- RedefineIndex
CREATE UNIQUE INDEX `session_sessionToken_key` ON `session`(`sessionToken`);
DROP INDEX `Session_sessionToken_key` ON `session`;

-- RedefineIndex
CREATE INDEX `session_userId_idx` ON `session`(`userId`);
DROP INDEX `Session_userId_idx` ON `session`;

-- RedefineIndex
CREATE INDEX `stand_ownerId_idx` ON `stand`(`ownerId`);
DROP INDEX `Stand_ownerId_idx` ON `stand`;

-- RedefineIndex
CREATE UNIQUE INDEX `stand_ownerId_key` ON `stand`(`ownerId`);
DROP INDEX `Stand_ownerId_key` ON `stand`;

-- RedefineIndex
CREATE UNIQUE INDEX `user_email_key` ON `user`(`email`);
DROP INDEX `User_email_key` ON `user`;

-- RedefineIndex
CREATE UNIQUE INDEX `user_username_key` ON `user`(`username`);
DROP INDEX `User_username_key` ON `user`;

-- RedefineIndex
CREATE UNIQUE INDEX `verificationToken_identifier_token_key` ON `verificationToken`(`identifier`, `token`);
DROP INDEX `VerificationToken_identifier_token_key` ON `verificationtoken`;
