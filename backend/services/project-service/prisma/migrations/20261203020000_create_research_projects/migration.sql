CREATE SCHEMA IF NOT EXISTS "public";
CREATE TYPE "ProjectStatus" AS ENUM ('PLANNING', 'IN_PROGRESS', 'ON_HOLD', 'COMPLETED', 'ARCHIVED');
CREATE TYPE "ProjectPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');
CREATE TYPE "ObjectiveStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED');
CREATE TYPE "ResearchQuestionStatus" AS ENUM ('OPEN', 'UNDER_INVESTIGATION', 'ANSWERED');
CREATE TYPE "ProjectActivityType" AS ENUM ('PROJECT_CREATED', 'PROJECT_UPDATED', 'STATUS_CHANGED', 'OBJECTIVE_ADDED', 'OBJECTIVE_UPDATED', 'OBJECTIVE_COMPLETED', 'QUESTION_ADDED', 'QUESTION_UPDATED', 'PROJECT_ARCHIVED', 'PROJECT_RESTORED', 'PROJECT_DELETED');

CREATE TABLE "research_projects" (
  "id" UUID NOT NULL, "userId" UUID NOT NULL, "title" VARCHAR(240) NOT NULL, "slug" VARCHAR(260), "description" TEXT,
  "researchDomain" VARCHAR(160) NOT NULL, "researchSubDomain" TEXT, "methodology" TEXT, "hypothesis" TEXT,
  "status" "ProjectStatus" NOT NULL DEFAULT 'PLANNING', "priority" "ProjectPriority" NOT NULL DEFAULT 'MEDIUM',
  "startDate" TIMESTAMP(3), "targetCompletionDate" TIMESTAMP(3), "completedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  "archivedAt" TIMESTAMP(3), "deletedAt" TIMESTAMP(3), CONSTRAINT "research_projects_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "project_objectives" (
  "id" UUID NOT NULL, "projectId" UUID NOT NULL, "title" VARCHAR(240) NOT NULL, "description" TEXT,
  "status" "ObjectiveStatus" NOT NULL DEFAULT 'NOT_STARTED', "position" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "project_objectives_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "research_questions" (
  "id" UUID NOT NULL, "projectId" UUID NOT NULL, "question" TEXT NOT NULL, "description" TEXT,
  "position" INTEGER NOT NULL DEFAULT 0, "status" "ResearchQuestionStatus" NOT NULL DEFAULT 'OPEN',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "research_questions_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "project_tags" (
  "id" UUID NOT NULL, "projectId" UUID NOT NULL, "name" VARCHAR(120) NOT NULL, "normalizedName" VARCHAR(120) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "project_tags_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "project_activities" (
  "id" UUID NOT NULL, "projectId" UUID NOT NULL, "userId" UUID NOT NULL, "activityType" "ProjectActivityType" NOT NULL,
  "description" TEXT NOT NULL, "metadata" JSONB, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "project_activities_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "research_projects_userId_idx" ON "research_projects"("userId");
CREATE INDEX "research_projects_status_idx" ON "research_projects"("status");
CREATE INDEX "research_projects_researchDomain_idx" ON "research_projects"("researchDomain");
CREATE INDEX "research_projects_createdAt_idx" ON "research_projects"("createdAt");
CREATE INDEX "research_projects_updatedAt_idx" ON "research_projects"("updatedAt");
CREATE INDEX "research_projects_archivedAt_idx" ON "research_projects"("archivedAt");
CREATE INDEX "research_projects_deletedAt_idx" ON "research_projects"("deletedAt");
CREATE UNIQUE INDEX "research_projects_userId_slug_key" ON "research_projects"("userId", "slug");
CREATE INDEX "project_objectives_projectId_idx" ON "project_objectives"("projectId");
CREATE INDEX "research_questions_projectId_idx" ON "research_questions"("projectId");
CREATE INDEX "project_tags_projectId_idx" ON "project_tags"("projectId");
CREATE INDEX "project_tags_normalizedName_idx" ON "project_tags"("normalizedName");
CREATE UNIQUE INDEX "project_tags_projectId_normalizedName_key" ON "project_tags"("projectId", "normalizedName");
CREATE INDEX "project_activities_projectId_createdAt_idx" ON "project_activities"("projectId", "createdAt");
CREATE INDEX "project_activities_userId_idx" ON "project_activities"("userId");

ALTER TABLE "project_objectives" ADD CONSTRAINT "project_objectives_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "research_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "research_questions" ADD CONSTRAINT "research_questions_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "research_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_tags" ADD CONSTRAINT "project_tags_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "research_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_activities" ADD CONSTRAINT "project_activities_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "research_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
