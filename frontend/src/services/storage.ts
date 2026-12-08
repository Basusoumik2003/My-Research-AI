import type { UserProfile } from '@/types/workspace';
import type { WorkspaceStateSnapshot } from '@/types/workspace';

const STORAGE_KEY = 'my_research_phase1_workspace_v1';
const emptyUser: UserProfile = { id: '', fullName: '', email: '', researcherType: 'Student', academicDomain: '', researchInterests: [], bio: '', joinedAt: '' };
const createEmptyWorkspaceState = (): WorkspaceStateSnapshot => ({ isAuthenticated: false, user: emptyUser, projects: [], documents: [], activities: [], notifications: [], preferences: { sidebarCollapsed: false, projectsViewMode: 'grid', libraryViewMode: 'grid', emailDigestEnabled: true, processingAlertsEnabled: true } });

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
    return createEmptyWorkspaceState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createEmptyWorkspaceState();
      saveWorkspaceSnapshot(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<WorkspaceStateSnapshot>;
    const fallback = createEmptyWorkspaceState();

    return {
      // Authentication is owned by AuthContext/backend. Never restore a stale
      // demo user or authentication flag from the old local workspace snapshot.
      isAuthenticated: false,
      user: fallback.user,
      projects: [],
      documents: [],
      activities: [],
      notifications: [],
      preferences: { ...fallback.preferences, ...(parsed.preferences ?? {}) },
    };
  } catch {
    const initial = createEmptyWorkspaceState();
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

