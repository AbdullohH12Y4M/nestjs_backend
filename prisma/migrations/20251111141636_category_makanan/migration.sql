-- AlterTable
ALTER TABLE `menu` MODIFY `category` ENUM('Makanan', 'Minuman', 'Snack') NOT NULL;

-- AlterTable
ALTER TABLE `user` ALTER COLUMN `updateAt` DROP DEFAULT;
