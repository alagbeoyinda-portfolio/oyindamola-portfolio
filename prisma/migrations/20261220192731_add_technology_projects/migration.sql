-- CreateEnum
CREATE TYPE "TechnologyProjectStatus" AS ENUM ('IN_PROGRESS', 'COMPLETED', 'ON_HOLD');

-- CreateTable
CREATE TABLE "TechnologyProject" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "organisation" TEXT,
    "description" TEXT NOT NULL,
    "startDate" DATE NOT NULL,
    "endDate" DATE,
    "status" "TechnologyProjectStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "responsibilities" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "deliveryFocus" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TechnologyProject_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TechnologyProject_sortOrder_idx" ON "TechnologyProject"("sortOrder");

-- CreateIndex
CREATE INDEX "TechnologyProject_isPublished_idx" ON "TechnologyProject"("isPublished");

-- CreateIndex
CREATE INDEX "TechnologyProject_status_idx" ON "TechnologyProject"("status");
