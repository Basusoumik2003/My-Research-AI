-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "ResearcherType" AS ENUM ('STUDENT', 'PHD_SCHOLAR', 'PROFESSOR', 'INDEPENDENT_RESEARCHER');
CREATE TYPE "PreferredLanguage" AS ENUM ('ENGLISH', 'HINDI', 'OTHER');
CREATE TYPE "CitationStyle" AS ENUM ('APA', 'MLA', 'CHICAGO', 'IEEE', 'HARVARD', 'OTHER');
CREATE TYPE "AnswerLength" AS ENUM ('CONCISE', 'BALANCED', 'DETAILED');

CREATE TABLE "researcher_profiles" (
    "id" UUID NOT NULL, "authUserId" UUID NOT NULL, "firstName" VARCHAR(100) NOT NULL,
    "lastName" VARCHAR(100) NOT NULL, "displayName" VARCHAR(200) NOT NULL,
    "profileImageUrl" TEXT, "researcherType" "ResearcherType" NOT NULL,
    "academicDomain" VARCHAR(160) NOT NULL, "currentPosition" TEXT, "institutionName" TEXT,
    "department" TEXT, "country" TEXT, "city" TEXT, "bio" TEXT, "websiteUrl" TEXT,
    "orcidId" TEXT, "linkedinUrl" TEXT, "githubUrl" TEXT,
    "profileCompleted" BOOLEAN NOT NULL DEFAULT false, "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "researcher_profiles_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "research_interests" (
    "id" UUID NOT NULL, "profileId" UUID NOT NULL, "name" VARCHAR(120) NOT NULL,
    "normalizedName" VARCHAR(120) NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "research_interests_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "academic_qualifications" (
    "id" UUID NOT NULL, "profileId" UUID NOT NULL, "degree" VARCHAR(160) NOT NULL,
    "fieldOfStudy" VARCHAR(200) NOT NULL, "institutionName" VARCHAR(200) NOT NULL,
    "startYear" INTEGER, "endYear" INTEGER, "grade" TEXT, "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "academic_qualifications_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "research_preferences" (
    "id" UUID NOT NULL, "profileId" UUID NOT NULL,
    "preferredLanguage" "PreferredLanguage" NOT NULL DEFAULT 'ENGLISH',
    "preferredCitationStyle" "CitationStyle" NOT NULL DEFAULT 'APA',
    "preferredResearchFields" JSONB NOT NULL,
    "preferredAnswerLength" "AnswerLength" NOT NULL DEFAULT 'BALANCED',
    "enableResearchSuggestions" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "research_preferences_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "researcher_profiles_authUserId_key" ON "researcher_profiles"("authUserId");
CREATE INDEX "researcher_profiles_authUserId_idx" ON "researcher_profiles"("authUserId");
CREATE INDEX "researcher_profiles_academicDomain_idx" ON "researcher_profiles"("academicDomain");
CREATE INDEX "research_interests_profileId_idx" ON "research_interests"("profileId");
CREATE INDEX "research_interests_normalizedName_idx" ON "research_interests"("normalizedName");
CREATE UNIQUE INDEX "research_interests_profileId_normalizedName_key" ON "research_interests"("profileId", "normalizedName");
CREATE INDEX "academic_qualifications_profileId_idx" ON "academic_qualifications"("profileId");
CREATE UNIQUE INDEX "research_preferences_profileId_key" ON "research_preferences"("profileId");
CREATE INDEX "research_preferences_profileId_idx" ON "research_preferences"("profileId");

ALTER TABLE "research_interests" ADD CONSTRAINT "research_interests_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "researcher_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "academic_qualifications" ADD CONSTRAINT "academic_qualifications_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "researcher_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "research_preferences" ADD CONSTRAINT "research_preferences_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "researcher_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
