CREATE SCHEMA IF NOT EXISTS "public";
CREATE TABLE "DiscoverySearchHistory" ("id" UUID NOT NULL,"userId" UUID NOT NULL,"query" TEXT NOT NULL,"filters" JSONB NOT NULL,"providers" JSONB NOT NULL,"resultCount" INTEGER NOT NULL,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,CONSTRAINT "DiscoverySearchHistory_pkey" PRIMARY KEY ("id"));
CREATE TABLE "SavedDiscoveryPaper" ("id" UUID NOT NULL,"userId" UUID NOT NULL,"paperIdentifier" TEXT NOT NULL,"providerIdentifiers" JSONB NOT NULL,"doi" TEXT,"title" TEXT NOT NULL,"metadata" JSONB NOT NULL,"savedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,CONSTRAINT "SavedDiscoveryPaper_pkey" PRIMARY KEY ("id"));
CREATE TABLE "DiscoveryPreference" ("id" UUID NOT NULL,"userId" UUID NOT NULL,"preferredProviders" JSONB NOT NULL,"preferredFields" JSONB NOT NULL,"defaultSort" TEXT NOT NULL DEFAULT 'relevance',"defaultOpenAccessOnly" BOOLEAN NOT NULL DEFAULT false,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,CONSTRAINT "DiscoveryPreference_pkey" PRIMARY KEY ("id"));
CREATE INDEX "DiscoverySearchHistory_userId_createdAt_idx" ON "DiscoverySearchHistory"("userId","createdAt");
CREATE INDEX "SavedDiscoveryPaper_userId_savedAt_idx" ON "SavedDiscoveryPaper"("userId","savedAt");
CREATE UNIQUE INDEX "SavedDiscoveryPaper_userId_paperIdentifier_key" ON "SavedDiscoveryPaper"("userId","paperIdentifier");
CREATE UNIQUE INDEX "DiscoveryPreference_userId_key" ON "DiscoveryPreference"("userId");
