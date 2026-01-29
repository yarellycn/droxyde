/*
  Warnings:

  - The primary key for the `channels` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_channel` on the `channels` table. All the data in the column will be lost.
  - The primary key for the `messages` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_message` on the `messages` table. All the data in the column will be lost.
  - The primary key for the `server_members` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_server_members` on the `server_members` table. All the data in the column will be lost.
  - The primary key for the `servers` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_server` on the `servers` table. All the data in the column will be lost.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_user` on the `users` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "channels" DROP CONSTRAINT "channels_id_server_fkey";

-- DropForeignKey
ALTER TABLE "messages" DROP CONSTRAINT "messages_id_channel_fkey";

-- DropForeignKey
ALTER TABLE "messages" DROP CONSTRAINT "messages_id_user_fkey";

-- DropForeignKey
ALTER TABLE "server_members" DROP CONSTRAINT "server_members_id_server_fkey";

-- DropForeignKey
ALTER TABLE "server_members" DROP CONSTRAINT "server_members_id_user_fkey";

-- DropForeignKey
ALTER TABLE "servers" DROP CONSTRAINT "servers_id_user_fkey";

-- AlterTable
ALTER TABLE "channels" DROP CONSTRAINT "channels_pkey",
DROP COLUMN "id_channel",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "channels_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "messages" DROP CONSTRAINT "messages_pkey",
DROP COLUMN "id_message",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "messages_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "server_members" DROP CONSTRAINT "server_members_pkey",
DROP COLUMN "id_server_members",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "server_members_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "servers" DROP CONSTRAINT "servers_pkey",
DROP COLUMN "id_server",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "servers_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id_user",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "servers" ADD CONSTRAINT "servers_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "server_members" ADD CONSTRAINT "server_members_id_server_fkey" FOREIGN KEY ("id_server") REFERENCES "servers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "server_members" ADD CONSTRAINT "server_members_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "channels" ADD CONSTRAINT "channels_id_server_fkey" FOREIGN KEY ("id_server") REFERENCES "servers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_id_channel_fkey" FOREIGN KEY ("id_channel") REFERENCES "channels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
