import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/public/HomePage';
import { PlaceholderRoutePage } from '@/pages/public/PlaceholderRoutePage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/sign-in"
        element={
          <PlaceholderRoutePage
            eyebrow="Account Access"
            title="Sign In to My Research"
            description="Workspace sign-in and institutional SSO authentication will be connected once the identity and multi-tenancy service is enabled."
            milestoneNote="Placeholder route: authentication is intentionally omitted during the public landing page milestone."
          />
        }
      />

      <Route
        path="/get-started"
        element={
          <PlaceholderRoutePage
            eyebrow="Onboarding"
            title="Create Your My Research Workspace"
            description="Individual scholar registration, personal workspace creation, and team invitations are being built as part of Milestone M1."
            milestoneNote="Placeholder route: registration and onboarding flows will connect to /api/v1/auth/register in the next milestone."
          />
        }
      />

      <Route
        path="/resources/guides"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Research Guides"
            description="Practical methodology guides covering scholarly discovery, structured evidence extraction, and citation-verified literature reviews."
            milestoneNote="Placeholder route: public editorial guide articles will be published here."
          />
        }
      />

      <Route
        path="/resources/documentation"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Documentation"
            description="Technical documentation for workspace permissions, supported PDF and DOCX ingestion, and citation export formats."
            milestoneNote="Placeholder route: developer and researcher documentation portal."
          />
        }
      />

      <Route
        path="/resources/blog"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="My Research Blog"
            description="Essays and engineering updates on hybrid scholarly retrieval, grounded citations, and transparent academic workflows."
            milestoneNote="Placeholder route: editorial blog feed."
          />
        }
      />

      <Route
        path="/resources/help-center"
        element={
          <PlaceholderRoutePage
            eyebrow="Resources"
            title="Help Center"
            description="Guidance on document privacy, supported scholarly metadata providers, and institutional account administration."
            milestoneNote="Placeholder route: searchable help articles."
          />
        }
      />

      <Route
        path="/company/about"
        element={
          <PlaceholderRoutePage
            eyebrow="Company"
            title="About My Research"
            description="My Research is built around evidence before eloquence, private-by-default workspaces, and transparent scholarly provenance."
            milestoneNote="Placeholder route: company overview page."
          />
        }
      />

      <Route
        path="/company/integrity"
        element={
          <PlaceholderRoutePage
            eyebrow="Research Integrity"
            title="Evidence, Transparency & Accountability"
            description="Every generated claim is designed to trace back to verified source passages, while keeping researchers fully accountable for scholarly conclusions."
            milestoneNote="Placeholder route: detailed research integrity principles."
          />
        }
      />

      <Route
        path="/legal/privacy"
        element={
          <PlaceholderRoutePage
            eyebrow="Legal"
            title="Privacy Policy"
            description="Uploaded documents, conversations, and institutional collections are private by default and isolated per workspace."
            milestoneNote="Placeholder route: formal privacy policy text pending legal review."
          />
        }
      />

      <Route
        path="/legal/terms"
        element={
          <PlaceholderRoutePage
            eyebrow="Legal"
            title="Terms of Service"
            description="Terms governing personal workspaces, institutional licensing, and lawful handling of scholarly metadata and uploaded documents."
            milestoneNote="Placeholder route: formal terms of service pending legal review."
          />
        }
      />

      <Route
        path="/contact"
        element={
          <PlaceholderRoutePage
            eyebrow="Contact"
            title="Connect with My Research"
            description="Reach out regarding university licensing, departmental workspaces, or scholarly partnerships."
            milestoneNote="Placeholder route: contact inquiry submission will be enabled when backend services are connected."
          />
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
