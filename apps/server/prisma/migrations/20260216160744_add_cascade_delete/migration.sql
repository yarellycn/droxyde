-- DropForeignKey
ALTER TABLE "Message" DROP CONSTRAINT "Message_idChannel_fkey";

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_idChannel_fkey" FOREIGN KEY ("idChannel") REFERENCES "Channel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
