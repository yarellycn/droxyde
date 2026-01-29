/*
  Warnings:

  - You are about to drop the column `is_admin` on the `server_members` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "channels" ALTER COLUMN "type" SET DEFAULT 'text';

-- AlterTable
ALTER TABLE "server_members" DROP COLUMN "is_admin",
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'member';

-- AlterTable
ALTER TABLE "servers" ADD COLUMN     "description" TEXT,
ADD COLUMN     "icon" TEXT,
ADD COLUMN     "is_public" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "role",
ADD COLUMN     "last_login" TIMESTAMP(3),
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'offline',
ALTER COLUMN "telephone" SET DATA TYPE TEXT;
