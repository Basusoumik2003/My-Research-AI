import { createInitialWorkspaceState } from '@/mocks/seedData';
import type { WorkspaceStateSnapshot } from '@/types/workspace';

const STORAGE_KEY = 'my_research_phase1_workspace_v1';

// Temporary in-memory registry for session-uploaded PDF object URLs.
// Binary PDF data is intentionally never persisted to localStorage.
const sessionBlobRegistry = new Map<string, string>();

export function registerSessionDocumentBlob(documentId: string, file: File): string {
  const existing = sessionBlobRegistry.get(documentId);
  if (existing) {
    URL.revokeObjectURL(existing);
  }
  const objectUrl = URL.createObjectURL(file);
  sessionBlobRegistry.set(documentId, objectUrl);
  return objectUrl;
}

export function getSessionDocumentBlobUrl(documentId: string): string | undefined {
  return sessionBlobRegistry.get(documentId);
}

export function revokeSessionDocumentBlob(documentId: string): void {
  const url = sessionBlobRegistry.get(documentId);
  if (url) {
    URL.revokeObjectURL(url);
    sessionBlobRegistry.delete(documentId);
  }
}

export function loadWorkspaceSnapshot(): WorkspaceStateSnapshot {
  if (typeof window === 'undefined') {
    return createInitialWorkspaceState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createInitialWorkspaceState();
      saveWorkspaceSnapshot(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<WorkspaceStateSnapshot>;
    const fallback = createInitialWorkspaceState();

    // Clean any stale hasSessionBlob flags after page refresh since Object URLs do not survive reload
    const cleanedDocuments = (parsed.documents ?? fallback.documents).map((doc) => ({
      ...doc,
      hasSessionBlob: sessionBlobRegistry.has(doc.id),
    }));

    return {
      isAuthenticated: parsed.isAuthenticated ?? fallback.isAuthenticated,
      user: { ...fallback.user, ...(parsed.user ?? {}) },
      projects: Array.isArray(parsed.projects) ? parsed.projects : fallback.projects,
      documents: cleanedDocuments,
      activities: Array.isArray(parsed.activities) ? parsed.activities : fallback.activities,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : fallback.notifications,
      preferences: { ...fallback.preferences, ...(parsed.preferences ?? {}) },
    };
  } catch {
    const initial = createInitialWorkspaceState();
    saveWorkspaceSnapshot(initial);
    return initial;
  }
}

export function saveWorkspaceSnapshot(snapshot: WorkspaceStateSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetWorkspaceSnapshot(): WorkspaceStateSnapshot {
  sessionBlobRegistry.forEach((url) => URL.revokeObjectURL(url));
  sessionBlobRegistry.clear();
  const fresh = createInitialWorkspaceState();
  fresh.isAuthenticated = true;
  saveWorkspaceSnapshot(fresh);
  return fresh;
}
