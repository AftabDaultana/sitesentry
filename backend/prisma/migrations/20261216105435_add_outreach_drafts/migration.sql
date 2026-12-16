-- CreateEnum
CREATE TYPE "OutreachDraftStatus" AS ENUM ('DRAFT', 'READY', 'SENT', 'FAILED');

-- CreateTable
CREATE TABLE "OutreachDraft" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "discoveredListingId" TEXT NOT NULL,
    "recipientEmail" TEXT NOT NULL,
    "recipientName" TEXT,
    "subject" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "auditSummary" JSONB,
    "status" "OutreachDraftStatus" NOT NULL DEFAULT 'DRAFT',
    "sentAt" TIMESTAMP(3),
    "messageId" TEXT,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OutreachDraft_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OutreachDraft_userId_status_createdAt_idx" ON "OutreachDraft"("userId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "OutreachDraft_discoveredListingId_idx" ON "OutreachDraft"("discoveredListingId");

-- CreateIndex
CREATE UNIQUE INDEX "OutreachDraft_userId_discoveredListingId_key" ON "OutreachDraft"("userId", "discoveredListingId");

-- AddForeignKey
ALTER TABLE "OutreachDraft" ADD CONSTRAINT "OutreachDraft_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OutreachDraft" ADD CONSTRAINT "OutreachDraft_discoveredListingId_fkey" FOREIGN KEY ("discoveredListingId") REFERENCES "DiscoveredListing"("id") ON DELETE CASCADE ON UPDATE CASCADE;
