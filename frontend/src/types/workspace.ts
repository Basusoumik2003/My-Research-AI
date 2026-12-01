export type ResearcherType =
  | 'Student'
  | 'PhD Scholar'
  | 'Professor'
  | 'Independent Researcher';

export type ProjectStatus = 'Planning' | 'In Progress' | 'Completed';

export type DocumentProcessingStatus =
  | 'Uploaded'
  | 'Extracting text'
  | 'Extracting metadata'
  | 'Processing completed'
  | 'Failed';

export type DocumentFileType = 'PDF' | 'DOCX';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  researcherType: ResearcherType;
  academicDomain: string;
  researchInterests: string[];
  bio: string;
  joinedAt: string;
}

export interface ProjectNote {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  createdAt: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  description: string;
  researchDomain: string;
  objectives: string;
  researchQuestions: string[];
  keywords: string[];
  status: ProjectStatus;
  startDate: string;
  createdAt: string;
  updatedAt: string;
  notes: ProjectNote[];
}

export interface LibraryDocument {
  id: string;
  title: string;
  authors: string;
  publicationYear: number;
  doi?: string;
  fileType: DocumentFileType;
  fileName: string;
  fileSizeBytes: number;
  uploadedAt: string;
  processingStatus: DocumentProcessingStatus;
  projectIds: string[];
  tags: string[];
  description?: string;
  abstractPreview?: string;
  pageCount?: number;
  hasSessionBlob?: boolean;
}

export type ActivityType =
  | 'project_created'
  | 'project_updated'
  | 'project_deleted'
  | 'document_uploaded'
  | 'document_processed'
  | 'note_added';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
  targetPath?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  targetPath?: string;
}

export interface WorkspacePreferences {
  sidebarCollapsed: boolean;
  projectsViewMode: 'grid' | 'list';
  libraryViewMode: 'grid' | 'list';
  emailDigestEnabled: boolean;
  processingAlertsEnabled: boolean;
}

export interface WorkspaceStateSnapshot {
  isAuthenticated: boolean;
  user: UserProfile;
  projects: ResearchProject[];
  documents: LibraryDocument[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  preferences: WorkspacePreferences;
}

export interface ProjectInput {
  title: string;
  description: string;
  researchDomain: string;
  objectives: string;
  researchQuestions: string[];
  keywords: string[];
  status: ProjectStatus;
  startDate: string;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  researcherType: ResearcherType;
  academicDomain: string;
  researchInterests: string[];
}
