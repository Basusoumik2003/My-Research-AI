-- CreateEnum
CREATE TYPE "ProjectNoteLinkType" AS ENUM ('DOCUMENT', 'PAPER');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ProjectActivityType" ADD VALUE 'PROJECT_NOTE_CREATED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'PROJECT_NOTE_UPDATED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'PROJECT_NOTE_DELETED';

-- CreateTable
CREATE TABLE "project_notes" (
    "id" UUID NOT NULL,
    "projectId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "title" VARCHAR(240) NOT NULL,
    "content" TEXT NOT NULL,
    "topic" VARCHAR(160),
    "isPinned" BOOLEAN NOT NULL DEFAULT false,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_notes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_note_tags" (
    "id" UUID NOT NULL,
    "noteId" UUID NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "normalizedName" VARCHAR(120) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_note_tags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_note_links" (
    "id" UUID NOT NULL,
    "noteId" UUID NOT NULL,
    "linkType" "ProjectNoteLinkType" NOT NULL,
    "itemKey" VARCHAR(500) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_note_links_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_notes_projectId_updatedAt_idx" ON "project_notes"("projectId", "updatedAt");

-- CreateIndex
CREATE INDEX "project_notes_userId_updatedAt_idx" ON "project_notes"("userId", "updatedAt");

-- CreateIndex
CREATE INDEX "project_notes_projectId_isPinned_idx" ON "project_notes"("projectId", "isPinned");

-- CreateIndex
CREATE INDEX "project_notes_projectId_isFavorite_idx" ON "project_notes"("projectId", "isFavorite");

-- CreateIndex
CREATE INDEX "project_note_tags_noteId_idx" ON "project_note_tags"("noteId");

-- CreateIndex
CREATE UNIQUE INDEX "project_note_tags_noteId_normalizedName_key" ON "project_note_tags"("noteId", "normalizedName");

-- CreateIndex
CREATE INDEX "project_note_links_noteId_linkType_idx" ON "project_note_links"("noteId", "linkType");

-- CreateIndex
CREATE UNIQUE INDEX "project_note_links_noteId_linkType_itemKey_key" ON "project_note_links"("noteId", "linkType", "itemKey");

-- AddForeignKey
ALTER TABLE "project_notes" ADD CONSTRAINT "project_notes_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "research_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_note_tags" ADD CONSTRAINT "project_note_tags_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "project_notes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_note_links" ADD CONSTRAINT "project_note_links_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "project_notes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
