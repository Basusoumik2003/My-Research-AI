import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import { workspaceService } from '@/services/workspaceService';
import type {
  DocumentProcessingStatus,
  LibraryDocument,
  ProjectInput,
  RegisterInput,
  ResearchProject,
  UserProfile,
  WorkspacePreferences,
  WorkspaceStateSnapshot,
} from '@/types/workspace';
import { useAuth } from '@/context/AuthContext';
import { getProfile } from '@/api/services/user.api';
import { createProject as createProjectApi, deleteProject as deleteProjectApi, getProject as getProjectApi, listProjects, updateProject as updateProjectApi } from '@/api/services/projects.api';
import type { ApiProject } from '@/api/types';
import { completeUpload, deleteDocument as deleteDocumentApi, initiateUpload, listDocuments, updateDocument as updateDocumentApi } from '@/api/services/documents.api';

const projectStatus = (status?: string): ResearchProject['status'] => ({ PLANNING: 'Planning', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed' }[status ?? 'PLANNING'] as ResearchProject['status'] ?? 'Planning');
const mapProject = (project: ApiProject & Record<string, any>): ResearchProject => ({
  id: project.id,
  title: project.title,
  description: project.description ?? '',
  researchDomain: project.researchDomain ?? '',
  objectives: Array.isArray(project.objectives) ? project.objectives.map((item: any) => item.title ?? item.description ?? '').join('\n') : '',
  researchQuestions: Array.isArray(project.questions ?? project.researchQuestions) ? (project.questions ?? project.researchQuestions).map((item: any) => item.question ?? item.title ?? '') : [],
  keywords: Array.isArray(project.tags ?? project.keywords) ? (project.tags ?? project.keywords).map((item: any) => item.name ?? item) : [],
  status: projectStatus(project.status),
  startDate: project.startDate ? String(project.startDate).slice(0, 10) : new Date().toISOString().slice(0, 10),
  createdAt: project.createdAt,
  updatedAt: project.updatedAt,
  notes: [],
});
const mapDocument = (document: any): LibraryDocument => {
  // upload/complete returns { document, version }, while list/detail return the
  // document directly. Normalize both API shapes before rendering.
  const record = document?.document ?? document ?? {};
  const version = document?.version ?? record?.versions?.[0] ?? {};
  const mimeType = record.mimeType ?? version.mimeType ?? '';
  const fileName = record.originalFilename ?? version.originalFilename ?? 'Untitled document';
  const fileSizeBytes = record.fileSizeBytes ?? version.fileSizeBytes ?? 0;
  return {
  id: record.id,
  title: record.title ?? fileName,
  authors: '',
  publicationYear: new Date(record.createdAt ?? Date.now()).getFullYear(),
  fileType: String(mimeType).includes('pdf') || fileName.toLowerCase().endsWith('.pdf') ? 'PDF' : 'DOCX',
  fileName,
  fileSizeBytes: Number(fileSizeBytes),
  uploadedAt: record.uploadedAt ?? record.createdAt ?? new Date().toISOString(),
  processingStatus: ({ UPLOAD_PENDING: 'Uploaded', UPLOADED: 'Uploaded', PROCESSING: 'Extracting text', READY: 'Processing completed', FAILED: 'Failed' }[record.status] ?? 'Uploaded') as LibraryDocument['processingStatus'],
  projectIds: record.projectId ? [record.projectId] : [],
  tags: [],
  description: record.description ?? undefined,
  };
};

interface WorkspaceContextValue {
  state: WorkspaceStateSnapshot;
  login: (email: string) => void;
  loginWithGoogle: () => void;
  register: (input: RegisterInput) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updatePreferences: (updates: Partial<WorkspacePreferences>) => void;
  createProject: (input: ProjectInput) => Promise<ResearchProject>;
  updateProject: (projectId: string, input: ProjectInput) => Promise<void>;
  duplicateProject: (projectId: string) => ResearchProject | null;
  deleteProject: (projectId: string) => Promise<void>;
  addProjectNote: (projectId: string, title: string, content: string) => void;
  updateProjectNote: (projectId: string, noteId: string, title: string, content: string) => void;
  deleteProjectNote: (projectId: string, noteId: string) => void;
  addUploadedDocument: (params: {
    file: File;
    title: string;
    authors: string;
    publicationYear: number;
    projectId?: string;
    tags: string[];
    description?: string;
    processingStatus: DocumentProcessingStatus;
  }) => Promise<LibraryDocument>;
  updateDocumentStatus: (documentId: string, status: DocumentProcessingStatus) => void;
  renameDocument: (documentId: string, title: string, authors: string) => Promise<void>;
  setDocumentProjects: (documentId: string, projectIds: string[]) => Promise<void>;
  deleteDocument: (documentId: string) => Promise<void>;
  refreshDocuments: () => Promise<void>;
  markAllNotificationsRead: () => void;
  markNotificationRead: (notificationId: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WorkspaceStateSnapshot>(() =>
    workspaceService.getSnapshot()
  );
  const { user, isLoading: authLoading } = useAuth();

  const refreshDocuments = useCallback(async () => {
    const response = await listDocuments({ limit: 100 });
    const payload = (response.data as { data?: { items?: unknown[] } }).data;
    setState((current) => ({ ...current, documents: (payload?.items ?? []).map(mapDocument) }));
  }, []);

  useEffect(() => {
    if (authLoading || !user) return;
    getProfile()
      .then((response) => {
        const profile = (response.data as { data?: any }).data;
        if (!profile) return;
        const researcherTypeMap: Record<string, UserProfile['researcherType']> = {
          STUDENT: 'Student',
          PHD_SCHOLAR: 'PhD Scholar',
          PROFESSOR: 'Professor',
          INDEPENDENT_RESEARCHER: 'Independent Researcher',
        };
        setState((current) => ({
          ...current,
          isAuthenticated: true,
          user: {
            ...current.user,
            id: profile.authUserId ?? user.id,
            fullName: profile.displayName ?? `${profile.firstName ?? ''} ${profile.lastName ?? ''}`.trim(),
            email: user.email,
            researcherType: researcherTypeMap[profile.researcherType] ?? current.user.researcherType,
            academicDomain: profile.academicDomain ?? '',
            researchInterests: (profile.interests ?? []).map((interest: { name: string }) => interest.name),
            bio: profile.bio ?? '',
            joinedAt: profile.createdAt ?? current.user.joinedAt,
          },
        }));
      })
      .catch(() => {
        // A profile may not exist yet for older accounts; the settings page can create it.
      });
  }, [authLoading, user]);

  useEffect(() => {
    if (authLoading || !user) return;
    refreshDocuments().catch(() => undefined);
  }, [authLoading, user, refreshDocuments]);

  useEffect(() => {
    if (authLoading || !user) return;
    listProjects({ limit: 100 })
      .then((response) => {
        const payload = (response.data as { data?: { items?: ApiProject[] } }).data;
        const items = payload?.items ?? [];
        Promise.all(items.map((item) => getProjectApi(item.id).then((detail) => (detail.data as { data: ApiProject }).data).catch(() => item)))
          .then((fullItems) => setState((current) => ({ ...current, projects: fullItems.map((item) => mapProject(item as ApiProject & Record<string, any>)) })));
      })
      .catch(() => undefined);
  }, [authLoading, user]);

  const login = useCallback((email: string) => {
    setState(workspaceService.login(email));
  }, []);

  const loginWithGoogle = useCallback(() => {
    setState(workspaceService.loginWithGoogle());
  }, []);

  const register = useCallback((input: RegisterInput) => {
    setState(workspaceService.register(input));
  }, []);

  const logout = useCallback(() => {
    setState(workspaceService.logout());
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setState(workspaceService.updateProfile(updates));
  }, []);

  const updatePreferences = useCallback((updates: Partial<WorkspacePreferences>) => {
    setState(workspaceService.updatePreferences(updates));
  }, []);

  const createProject = useCallback(async (input: ProjectInput) => {
    const response = await createProjectApi({
      title: input.title,
      description: input.description,
      researchDomain: input.researchDomain,
      status: input.status === 'In Progress' ? 'IN_PROGRESS' : input.status === 'Completed' ? 'COMPLETED' : 'PLANNING',
      startDate: input.startDate || null,
      keywords: input.keywords,
      objectives: input.objectives ? input.objectives.split('\n').filter(Boolean).map((title) => ({ title })) : [],
      researchQuestions: input.researchQuestions.filter(Boolean).map((question) => ({ question })),
    });
    const created = mapProject((response.data as { data: ApiProject }).data as ApiProject & Record<string, any>);
    setState((current) => ({ ...current, projects: [created, ...current.projects] }));
    return created;
  }, []);

  const updateProject = useCallback(async (projectId: string, input: ProjectInput) => {
    const response = await updateProjectApi(projectId, {
      title: input.title,
      description: input.description,
      researchDomain: input.researchDomain,
      status: input.status === 'In Progress' ? 'IN_PROGRESS' : input.status === 'Completed' ? 'COMPLETED' : 'PLANNING',
      startDate: input.startDate || null,
      keywords: input.keywords,
      objectives: input.objectives ? input.objectives.split('\n').filter(Boolean).map((title) => ({ title })) : [],
      researchQuestions: input.researchQuestions.filter(Boolean).map((question) => ({ question })),
    });
    const updated = mapProject((response.data as { data: ApiProject }).data as ApiProject & Record<string, any>);
    setState((current) => ({ ...current, projects: current.projects.map((item) => item.id === projectId ? updated : item) }));
  }, []);

  const duplicateProject = useCallback((projectId: string) => {
    const result = workspaceService.duplicateProject(projectId);
    setState(result.snapshot);
    return result.duplicated;
  }, []);

  const deleteProject = useCallback(async (projectId: string) => {
    await deleteProjectApi(projectId);
    setState((current) => ({ ...current, projects: current.projects.filter((item) => item.id !== projectId) }));
  }, []);

  const addProjectNote = useCallback(
    (projectId: string, title: string, content: string) => {
      setState(workspaceService.addProjectNote(projectId, title, content));
    },
    []
  );

  const updateProjectNote = useCallback(
    (projectId: string, noteId: string, title: string, content: string) => {
      setState(workspaceService.updateProjectNote(projectId, noteId, title, content));
    },
    []
  );

  const deleteProjectNote = useCallback((projectId: string, noteId: string) => {
    setState(workspaceService.deleteProjectNote(projectId, noteId));
  }, []);

  const addUploadedDocument = useCallback(
    async (params: {
      file: File;
      title: string;
      authors: string;
      publicationYear: number;
      projectId?: string;
      tags: string[];
      description?: string;
      processingStatus: DocumentProcessingStatus;
    }) => {
      const initiatedResponse = await initiateUpload({ filename: params.file.name, mimeType: params.file.type || 'application/pdf', fileSizeBytes: params.file.size, projectId: params.projectId, title: params.title, description: params.description });
      const session = (initiatedResponse.data as { data: { uploadSessionId: string; uploadUrl: string; requiredHeaders: Record<string, string> } }).data;
      const uploadResponse = await fetch(session.uploadUrl, { method: 'PUT', headers: session.requiredHeaders, body: params.file });
      if (!uploadResponse.ok) {
        const responseBody = await uploadResponse.text().catch(() => '');
        throw new Error(`Object storage upload failed (${uploadResponse.status})${responseBody ? `: ${responseBody.slice(0, 160)}` : ''}`);
      }
      const completedResponse = await completeUpload(session.uploadSessionId);
      const document = mapDocument((completedResponse.data as { data: unknown }).data);
      setState((current) => ({ ...current, documents: [document, ...current.documents] }));
      return document;
    },
    []
  );

  const updateDocumentStatus = useCallback(
    (documentId: string, status: DocumentProcessingStatus) => {
      setState(workspaceService.updateDocumentStatus(documentId, status));
    },
    []
  );

  const renameDocument = useCallback(async (documentId: string, title: string, _authors: string) => {
    const response = await updateDocumentApi(documentId, { title });
    const updated = mapDocument((response.data as { data: unknown }).data);
    setState((current) => ({ ...current, documents: current.documents.map((item) => item.id === documentId ? { ...item, ...updated } : item) }));
  }, []);

  const setDocumentProjects = useCallback(async (documentId: string, projectIds: string[]) => {
    const response = await updateDocumentApi(documentId, { projectId: projectIds[0] ?? null });
    const updated = mapDocument((response.data as { data: unknown }).data);
    setState((current) => ({ ...current, documents: current.documents.map((item) => item.id === documentId ? { ...item, ...updated } : item) }));
  }, []);

  const deleteDocument = useCallback(async (documentId: string) => {
    await deleteDocumentApi(documentId);
    setState((current) => ({ ...current, documents: current.documents.filter((item) => item.id !== documentId) }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState(workspaceService.markAllNotificationsRead());
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setState(workspaceService.markNotificationRead(notificationId));
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      state,
      login,
      loginWithGoogle,
      register,
      logout,
      updateProfile,
      updatePreferences,
      createProject,
      updateProject,
      duplicateProject,
      deleteProject,
      addProjectNote,
      updateProjectNote,
      deleteProjectNote,
      addUploadedDocument,
      updateDocumentStatus,
      renameDocument,
      setDocumentProjects,
      deleteDocument,
      refreshDocuments,
      markAllNotificationsRead,
      markNotificationRead,
    }),
    [
      state,
      login,
      loginWithGoogle,
      register,
      logout,
      updateProfile,
      updatePreferences,
      createProject,
      updateProject,
      duplicateProject,
      deleteProject,
      addProjectNote,
      updateProjectNote,
      deleteProjectNote,
      addUploadedDocument,
      updateDocumentStatus,
      renameDocument,
      setDocumentProjects,
      deleteDocument,
      refreshDocuments,
      markAllNotificationsRead,
      markNotificationRead,
    ]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider');
  }
  return ctx;
}
