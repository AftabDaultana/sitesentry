-- CreateEnum
CREATE TYPE "DiscoverySourceType" AS ENUM ('SEARCH_ENGINE', 'BUSINESS_DIRECTORY');

-- AlterTable
ALTER TABLE "DiscoveryCampaign" ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "errorMessage" TEXT,
ADD COLUMN     "resultsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "startedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "DiscoveredListing" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "websiteUrl" TEXT,
    "normalizedDomain" TEXT,
    "sourceType" "DiscoverySourceType" NOT NULL DEFAULT 'SEARCH_ENGINE',
    "sourceName" TEXT,
    "directoryUrl" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "rating" DOUBLE PRECISION,
    "reviewCount" INTEGER,
    "rawPayload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DiscoveredListing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DiscoveredListing_organizationId_idx" ON "DiscoveredListing"("organizationId");

-- CreateIndex
CREATE INDEX "DiscoveredListing_campaignId_idx" ON "DiscoveredListing"("campaignId");

-- CreateIndex
CREATE INDEX "DiscoveredListing_organizationId_normalizedDomain_idx" ON "DiscoveredListing"("organizationId", "normalizedDomain");

-- AddForeignKey
ALTER TABLE "DiscoveredListing" ADD CONSTRAINT "DiscoveredListing_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiscoveredListing" ADD CONSTRAINT "DiscoveredListing_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "DiscoveryCampaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
