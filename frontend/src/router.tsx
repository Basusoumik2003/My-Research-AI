import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { WorkspaceLayout } from '@/layouts/WorkspaceLayout';
import { useAuth } from '@/context/AuthContext';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { AcademicDiscoveryPage } from '@/pages/discovery/AcademicDiscoveryPage';
import { AiResearchCopilotPage } from '@/pages/copilot/AiResearchCopilotPage';
import { ProjectNotesPage } from '@/pages/notes/ProjectNotesPage';
import { LibraryPage } from '@/pages/library/LibraryPage';
import { ProjectDetailsPage } from '@/pages/projects/ProjectDetailsPage';
import { ProjectsPage } from '@/pages/projects/ProjectsPage';
import { HomePage } from '@/pages/public/HomePage';
import { PlaceholderRoutePage } from '@/pages/public/PlaceholderRoutePage';
import { HelpSupportPage } from '@/pages/settings/HelpSupportPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { UploadPage } from '@/pages/upload/UploadPage';

function ProtectedWorkspaceRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <WorkspaceLayout>{children}</WorkspaceLayout>;
}

export function AppRouter() {
  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<HomePage />} />

      {/* Screen 1: Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-in" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/get-started" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Authenticated Phase 1 Personal Research Workspace */}
      <Route
        path="/dashboard"
        element={
          <ProtectedWorkspaceRoute>
            <DashboardPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/projects"
        element={
          <ProtectedWorkspaceRoute>
            <ProjectsPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/projects/:projectId"
        element={
          <ProtectedWorkspaceRoute>
            <ProjectDetailsPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/library"
        element={
          <ProtectedWorkspaceRoute>
            <LibraryPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/upload"
        element={
          <ProtectedWorkspaceRoute>
            <UploadPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/discovery"
        element={
          <ProtectedWorkspaceRoute>
            <AcademicDiscoveryPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/copilot"
        element={
          <ProtectedWorkspaceRoute>
            <AiResearchCopilotPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/notes"
        element={
          <ProtectedWorkspaceRoute>
            <ProjectNotesPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedWorkspaceRoute>
            <SettingsPage />
          </ProtectedWorkspaceRoute>
        }
      />
      <Route
        path="/help"
        element={
          <ProtectedWorkspaceRoute>
            <HelpSupportPage />
          </ProtectedWorkspaceRoute>
        }
      />

      {/* Public Informational Routes */}
      <Route
        path="/resources/guides"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Research Guides"
            description="Practical methodology guides covering scholarly discovery, structured evidence extraction, and citation-verified literature reviews."
            milestoneNote="Editorial guide articles for individual scholars."
          />
        }
      />

      <Route
        path="/resources/documentation"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Documentation"
            description="Reference guide for managing personal research projects, PDF uploads, and citation formats."
            milestoneNote="Researcher documentation portal."
          />
        }
      />

      <Route
        path="/resources/blog"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="My Research Blog"
            description="Notes on scholarly reading workflows, evaluation rigor, and product updates."
            milestoneNote="Editorial blog feed."
          />
        }
      />

      <Route
        path="/resources/help-center"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Help Center"
            description="Guidance on personal workspace privacy, supported PDF formats, and project organization."
            milestoneNote="Searchable help articles."
          />
        }
      />

      <Route
        path="/company/about"
        element={
          <PlaceholderRoutePage
            eyebrow="About"
            title="About My Research"
            description="My Research is built around evidence before eloquence, private-by-default personal workspaces, and transparent scholarly organization."
            milestoneNote="Product overview page."
          />
        }
      />

      <Route
        path="/company/integrity"
        element={
          <PlaceholderRoutePage
            eyebrow="Research Integrity"
            title="Evidence, Transparency & Accountability"
            description="Designed so scholars remain in complete control of their sources, notes, and research conclusions."
            milestoneNote="Research integrity principles."
          />
        }
      />

      <Route
        path="/legal/privacy"
        element={
          <PlaceholderRoutePage
            eyebrow="Legal"
            title="Privacy Policy"
            description="Uploaded documents, projects, and personal notes remain private to your individual workspace."
            milestoneNote="Formal privacy policy overview."
          />
        }
      />

      <Route
        path="/legal/terms"
        element={
          <PlaceholderRoutePage
            eyebrow="Legal"
            title="Terms of Service"
            description="Terms governing personal research workspaces and lawful handling of scholarly manuscripts."
            milestoneNote="Formal terms of service overview."
          />
        }
      />

      <Route
        path="/contact"
        element={
          <PlaceholderRoutePage
            eyebrow="Contact"
            title="Connect with My Research"
            description="Reach out with feedback or questions about your personal research workspace."
            milestoneNote="Contact support information."
          />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
