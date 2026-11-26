-- CreateEnum
CREATE TYPE "OrganizationMembershipStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED');

-- AlterTable
ALTER TABLE "OrganizationMember" ADD COLUMN     "status" "OrganizationMembershipStatus" NOT NULL DEFAULT 'PENDING';
