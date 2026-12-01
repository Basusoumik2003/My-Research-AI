import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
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

interface WorkspaceContextValue {
  state: WorkspaceStateSnapshot;
  login: (email: string) => void;
  loginWithGoogle: () => void;
  register: (input: RegisterInput) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updatePreferences: (updates: Partial<WorkspacePreferences>) => void;
  createProject: (input: ProjectInput) => ResearchProject;
  updateProject: (projectId: string, input: ProjectInput) => void;
  duplicateProject: (projectId: string) => ResearchProject | null;
  deleteProject: (projectId: string) => void;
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
  }) => LibraryDocument;
  updateDocumentStatus: (documentId: string, status: DocumentProcessingStatus) => void;
  renameDocument: (documentId: string, title: string, authors: string) => void;
  setDocumentProjects: (documentId: string, projectIds: string[]) => void;
  deleteDocument: (documentId: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (notificationId: string) => void;
  resetDemoData: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WorkspaceStateSnapshot>(() =>
    workspaceService.getSnapshot()
  );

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

  const createProject = useCallback((input: ProjectInput) => {
    const result = workspaceService.createProject(input);
    setState(result.snapshot);
    return result.project;
  }, []);

  const updateProject = useCallback((projectId: string, input: ProjectInput) => {
    setState(workspaceService.updateProject(projectId, input));
  }, []);

  const duplicateProject = useCallback((projectId: string) => {
    const result = workspaceService.duplicateProject(projectId);
    setState(result.snapshot);
    return result.duplicated;
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setState(workspaceService.deleteProject(projectId));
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
    (params: {
      file: File;
      title: string;
      authors: string;
      publicationYear: number;
      projectId?: string;
      tags: string[];
      description?: string;
      processingStatus: DocumentProcessingStatus;
    }) => {
      const result = workspaceService.addUploadedDocument(params);
      setState(result.snapshot);
      return result.document;
    },
    []
  );

  const updateDocumentStatus = useCallback(
    (documentId: string, status: DocumentProcessingStatus) => {
      setState(workspaceService.updateDocumentStatus(documentId, status));
    },
    []
  );

  const renameDocument = useCallback(
    (documentId: string, title: string, authors: string) => {
      setState(workspaceService.renameDocument(documentId, title, authors));
    },
    []
  );

  const setDocumentProjects = useCallback((documentId: string, projectIds: string[]) => {
    setState(workspaceService.setDocumentProjects(documentId, projectIds));
  }, []);

  const deleteDocument = useCallback((documentId: string) => {
    setState(workspaceService.deleteDocument(documentId));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState(workspaceService.markAllNotificationsRead());
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setState(workspaceService.markNotificationRead(notificationId));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(workspaceService.resetDemoData());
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
      markAllNotificationsRead,
      markNotificationRead,
      resetDemoData,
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
      markAllNotificationsRead,
      markNotificationRead,
      resetDemoData,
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
