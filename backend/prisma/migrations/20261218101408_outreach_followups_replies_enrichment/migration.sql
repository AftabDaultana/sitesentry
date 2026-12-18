-- AlterEnum
ALTER TYPE "OutreachDraftStatus" ADD VALUE 'REPLIED';

-- AlterTable
ALTER TABLE "OutreachDraft" ADD COLUMN     "repliedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "UserEmailConfiguration" ADD COLUMN     "imapHost" TEXT,
ADD COLUMN     "imapPort" INTEGER,
ADD COLUMN     "imapSecure" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "lastReplySyncAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "OutreachFollowUp" (
    "id" TEXT NOT NULL,
    "outreachDraftId" TEXT NOT NULL,
    "stepNumber" INTEGER NOT NULL,
    "subject" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "status" "OutreachDraftStatus" NOT NULL DEFAULT 'DRAFT',
    "scheduledAt" TIMESTAMP(3),
    "sentAt" TIMESTAMP(3),
    "messageId" TEXT,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OutreachFollowUp_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OutreachReply" (
    "id" TEXT NOT NULL,
    "outreachDraftId" TEXT NOT NULL,
    "fromEmail" TEXT NOT NULL,
    "subject" TEXT,
    "bodyText" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "inReplyTo" TEXT,
    "receivedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OutreachReply_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OutreachFollowUp_status_scheduledAt_idx" ON "OutreachFollowUp"("status", "scheduledAt");

-- CreateIndex
CREATE UNIQUE INDEX "OutreachFollowUp_outreachDraftId_stepNumber_key" ON "OutreachFollowUp"("outreachDraftId", "stepNumber");

-- CreateIndex
CREATE UNIQUE INDEX "OutreachReply_messageId_key" ON "OutreachReply"("messageId");

-- CreateIndex
CREATE INDEX "OutreachReply_outreachDraftId_receivedAt_idx" ON "OutreachReply"("outreachDraftId", "receivedAt");

-- CreateIndex
CREATE INDEX "OutreachDraft_messageId_idx" ON "OutreachDraft"("messageId");

-- AddForeignKey
ALTER TABLE "OutreachFollowUp" ADD CONSTRAINT "OutreachFollowUp_outreachDraftId_fkey" FOREIGN KEY ("outreachDraftId") REFERENCES "OutreachDraft"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OutreachReply" ADD CONSTRAINT "OutreachReply_outreachDraftId_fkey" FOREIGN KEY ("outreachDraftId") REFERENCES "OutreachDraft"("id") ON DELETE CASCADE ON UPDATE CASCADE;
