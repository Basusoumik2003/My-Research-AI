import type {
  ActivityItem,
  DocumentProcessingStatus,
  LibraryDocument,
  ProjectInput,
  ProjectNote,
  RegisterInput,
  ResearchProject,
  UserProfile,
  WorkspacePreferences,
  WorkspaceStateSnapshot,
} from '@/types/workspace';
import {
  loadWorkspaceSnapshot,
  registerSessionDocumentBlob,
  resetWorkspaceSnapshot,
  revokeSessionDocumentBlob,
  saveWorkspaceSnapshot,
} from '@/services/storage';
import { generateId } from '@/utils/formatters';

function commit(
  updater: (current: WorkspaceStateSnapshot) => WorkspaceStateSnapshot
): WorkspaceStateSnapshot {
  const current = loadWorkspaceSnapshot();
  const next = updater(current);
  saveWorkspaceSnapshot(next);
  return next;
}

function prependActivity(
  activities: ActivityItem[],
  item: Omit<ActivityItem, 'id' | 'timestamp'>
): ActivityItem[] {
  const nextItem: ActivityItem = {
    ...item,
    id: generateId('act'),
    timestamp: new Date().toISOString(),
  };
  return [nextItem, ...activities].slice(0, 25);
}

/**
 * Clean service abstraction over localStorage so Phase 1 mock state
 * can be swapped cleanly for REST API calls in future phases.
 */
export const workspaceService = {
  getSnapshot(): WorkspaceStateSnapshot {
    return loadWorkspaceSnapshot();
  },

  resetDemoData(): WorkspaceStateSnapshot {
    return resetWorkspaceSnapshot();
  },

  login(email: string): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      isAuthenticated: true,
      user: {
        ...state.user,
        email: email.trim() || state.user.email,
      },
    }));
  },

  loginWithGoogle(): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      isAuthenticated: true,
    }));
  },

  register(input: RegisterInput): WorkspaceStateSnapshot {
    return commit((state) => {
      const nowIso = new Date().toISOString();
      const updatedUser: UserProfile = {
        ...state.user,
        id: generateId('usr'),
        fullName: input.fullName.trim(),
        email: input.email.trim(),
        researcherType: input.researcherType,
        academicDomain: input.academicDomain.trim(),
        researchInterests: input.researchInterests,
        joinedAt: nowIso,
      };
      return {
        ...state,
        isAuthenticated: true,
        user: updatedUser,
      };
    });
  },

  logout(): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      isAuthenticated: false,
    }));
  },

  updateProfile(updates: Partial<UserProfile>): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      user: {
        ...state.user,
        ...updates,
      },
    }));
  },

  updatePreferences(updates: Partial<WorkspacePreferences>): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      preferences: {
        ...state.preferences,
        ...updates,
      },
    }));
  },

  createProject(input: ProjectInput): {
    snapshot: WorkspaceStateSnapshot;
    project: ResearchProject;
  } {
    const nowIso = new Date().toISOString();
    const project: ResearchProject = {
      id: generateId('proj'),
      title: input.title.trim(),
      description: input.description.trim(),
      researchDomain: input.researchDomain.trim(),
      objectives: input.objectives.trim(),
      researchQuestions: input.researchQuestions.filter((q) => q.trim().length > 0),
      keywords: input.keywords.filter((k) => k.trim().length > 0),
      status: input.status,
      startDate: input.startDate,
      createdAt: nowIso,
      updatedAt: nowIso,
      notes: [],
    };

    const snapshot = commit((state) => ({
      ...state,
      projects: [project, ...state.projects],
      activities: prependActivity(state.activities, {
        type: 'project_created',
        title: 'Project created',
        detail: `Created "${project.title}" in ${project.researchDomain}.`,
        targetPath: `/projects/${project.id}`,
      }),
    }));

    return { snapshot, project };
  },

  updateProject(projectId: string, input: ProjectInput): WorkspaceStateSnapshot {
    const nowIso = new Date().toISOString();
    return commit((state) => {
      const updatedProjects = state.projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              title: input.title.trim(),
              description: input.description.trim(),
              researchDomain: input.researchDomain.trim(),
              objectives: input.objectives.trim(),
              researchQuestions: input.researchQuestions.filter((q) => q.trim().length > 0),
              keywords: input.keywords.filter((k) => k.trim().length > 0),
              status: input.status,
              startDate: input.startDate,
              updatedAt: nowIso,
            }
          : project
      );

      return {
        ...state,
        projects: updatedProjects,
        activities: prependActivity(state.activities, {
          type: 'project_updated',
          title: 'Project updated',
          detail: `Updated details for "${input.title.trim()}".`,
          targetPath: `/projects/${projectId}`,
        }),
      };
    });
  },

  duplicateProject(projectId: string): {
    snapshot: WorkspaceStateSnapshot;
    duplicated: ResearchProject | null;
  } {
    const current = loadWorkspaceSnapshot();
    const source = current.projects.find((p) => p.id === projectId);
    if (!source) {
      return { snapshot: current, duplicated: null };
    }

    const nowIso = new Date().toISOString();
    const copy: ResearchProject = {
      ...source,
      id: generateId('proj'),
      title: `${source.title} (Copy)`,
      status: 'Planning',
      createdAt: nowIso,
      updatedAt: nowIso,
      notes: source.notes.map((n) => ({
        ...n,
        id: generateId('note'),
      })),
    };

    const snapshot = commit((state) => ({
      ...state,
      projects: [copy, ...state.projects],
      activities: prependActivity(state.activities, {
        type: 'project_created',
        title: 'Project duplicated',
        detail: `Duplicated "${source.title}" into a new project workspace.`,
        targetPath: `/projects/${copy.id}`,
      }),
    }));

    return { snapshot, duplicated: copy };
  },

  deleteProject(projectId: string): WorkspaceStateSnapshot {
    return commit((state) => {
      const target = state.projects.find((p) => p.id === projectId);
      const nextProjects = state.projects.filter((p) => p.id !== projectId);
      const nextDocuments = state.documents.map((doc) => ({
        ...doc,
        projectIds: doc.projectIds.filter((id) => id !== projectId),
      }));

      return {
        ...state,
        projects: nextProjects,
        documents: nextDocuments,
        activities: prependActivity(state.activities, {
          type: 'project_deleted',
          title: 'Project removed',
          detail: target
            ? `Deleted project "${target.title}". Linked papers remain in My Library.`
            : 'Deleted a research project.',
          targetPath: '/projects',
        }),
      };
    });
  },

  addProjectNote(
    projectId: string,
    title: string,
    content: string
  ): WorkspaceStateSnapshot {
    const nowIso = new Date().toISOString();
    const newNote: ProjectNote = {
      id: generateId('note'),
      title: title.trim(),
      content: content.trim(),
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    return commit((state) => {
      const target = state.projects.find((p) => p.id === projectId);
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === projectId
            ? { ...p, updatedAt: nowIso, notes: [newNote, ...p.notes] }
            : p
        ),
        activities: prependActivity(state.activities, {
          type: 'note_added',
          title: 'Research note saved',
          detail: `Added note "${newNote.title}"${target ? ` to ${target.title}` : ''}.`,
          targetPath: `/projects/${projectId}`,
        }),
      };
    });
  },

  updateProjectNote(
    projectId: string,
    noteId: string,
    title: string,
    content: string
  ): WorkspaceStateSnapshot {
    const nowIso = new Date().toISOString();
    return commit((state) => ({
      ...state,
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              updatedAt: nowIso,
              notes: p.notes.map((n) =>
                n.id === noteId
                  ? { ...n, title: title.trim(), content: content.trim(), updatedAt: nowIso }
                  : n
              ),
            }
          : p
      ),
    }));
  },

  deleteProjectNote(projectId: string, noteId: string): WorkspaceStateSnapshot {
    const nowIso = new Date().toISOString();
    return commit((state) => ({
      ...state,
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              updatedAt: nowIso,
              notes: p.notes.filter((n) => n.id !== noteId),
            }
          : p
      ),
    }));
  },

  addUploadedDocument(params: {
    file: File;
    title: string;
    authors: string;
    publicationYear: number;
    projectId?: string;
    tags: string[];
    description?: string;
    processingStatus: DocumentProcessingStatus;
  }): { snapshot: WorkspaceStateSnapshot; document: LibraryDocument } {
    const docId = generateId('doc');
    registerSessionDocumentBlob(docId, params.file);

    const nowIso = new Date().toISOString();
    const doc: LibraryDocument = {
      id: docId,
      title: params.title.trim(),
      authors: params.authors.trim() || 'Uploaded Manuscript',
      publicationYear: params.publicationYear,
      fileType: params.file.name.toLowerCase().endsWith('.docx') ? 'DOCX' : 'PDF',
      fileName: params.file.name,
      fileSizeBytes: params.file.size,
      uploadedAt: nowIso,
      processingStatus: params.processingStatus,
      projectIds: params.projectId ? [params.projectId] : [],
      tags: params.tags,
      description: params.description?.trim() || undefined,
      abstractPreview:
        params.description?.trim() ||
        'Simulated Phase 1 upload metadata saved locally. Actual PDF text indexing and AI synthesis will connect in a later phase.',
      hasSessionBlob: true,
    };

    const snapshot = commit((state) => {
      const updatedProjects = params.projectId
        ? state.projects.map((p) =>
            p.id === params.projectId ? { ...p, updatedAt: nowIso } : p
          )
        : state.projects;

      return {
        ...state,
        projects: updatedProjects,
        documents: [doc, ...state.documents],
        activities: prependActivity(state.activities, {
          type:
            params.processingStatus === 'Processing completed'
              ? 'document_processed'
              : 'document_uploaded',
          title:
            params.processingStatus === 'Processing completed'
              ? 'Document processed'
              : 'Research paper uploaded',
          detail: `${doc.fileName} added to My Library (${params.processingStatus}).`,
          targetPath: '/library',
        }),
        notifications: [
          {
            id: generateId('notif'),
            title:
              params.processingStatus === 'Failed'
                ? 'Upload processing failed'
                : 'Document added to library',
            message: `${doc.title} (${params.processingStatus}).`,
            timestamp: nowIso,
            read: false,
            targetPath: '/library',
          },
          ...state.notifications,
        ].slice(0, 15),
      };
    });

    return { snapshot, document: doc };
  },

  updateDocumentStatus(
    documentId: string,
    status: DocumentProcessingStatus
  ): WorkspaceStateSnapshot {
    return commit((state) => {
      const target = state.documents.find((d) => d.id === documentId);
      return {
        ...state,
        documents: state.documents.map((doc) =>
          doc.id === documentId ? { ...doc, processingStatus: status } : doc
        ),
        activities:
          status === 'Processing completed' && target
            ? prependActivity(state.activities, {
                type: 'document_processed',
                title: 'Document processed',
                detail: `"${target.title}" completed simulated processing.`,
                targetPath: '/library',
              })
            : state.activities,
      };
    });
  },

  renameDocument(
    documentId: string,
    title: string,
    authors: string
  ): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      documents: state.documents.map((doc) =>
        doc.id === documentId
          ? {
              ...doc,
              title: title.trim(),
              authors: authors.trim() || doc.authors,
            }
          : doc
      ),
    }));
  },

  setDocumentProjects(
    documentId: string,
    projectIds: string[]
  ): WorkspaceStateSnapshot {
    const nowIso = new Date().toISOString();
    return commit((state) => ({
      ...state,
      documents: state.documents.map((doc) =>
        doc.id === documentId ? { ...doc, projectIds } : doc
      ),
      projects: state.projects.map((p) =>
        projectIds.includes(p.id) ? { ...p, updatedAt: nowIso } : p
      ),
    }));
  },

  deleteDocument(documentId: string): WorkspaceStateSnapshot {
    revokeSessionDocumentBlob(documentId);
    return commit((state) => ({
      ...state,
      documents: state.documents.filter((doc) => doc.id !== documentId),
    }));
  },

  markAllNotificationsRead(): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  markNotificationRead(notificationId: string): WorkspaceStateSnapshot {
    return commit((state) => ({
      ...state,
      notifications: state.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
    }));
  },
};
