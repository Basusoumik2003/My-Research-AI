import { useMemo, useState } from 'react';
import { Button } from '@mui/material';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileCheck2,
  FileText,
  FolderKanban,
  FolderPlus,
  Plus,
  Upload,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import {
  DocumentStatusLabel,
  ProjectStatusLabel,
} from '@/components/common/StatusIndicator';
import { PdfPreviewModal } from '@/components/library/PdfPreviewModal';
import { ProjectFormModal } from '@/components/projects/ProjectFormModal';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { LibraryDocument, ProjectInput } from '@/types/workspace';
import {
  formatRelativeTime,
  formatShortDate,
  getFirstName,
  getTimeGreeting,
} from '@/utils/formatters';

export function DashboardPage() {
  const { state, createProject } = useWorkspace();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<LibraryDocument | null>(null);

  const greeting = getTimeGreeting();
  const firstName = getFirstName(state.user.fullName);

  const stats = useMemo(() => {
    const activeProjects = state.projects.filter((p) => p.status !== 'Completed').length;
    const processedDocs = state.documents.filter(
      (d) => d.processingStatus === 'Processing completed'
    ).length;

    return [
      {
        label: 'Active Research Projects',
        value: activeProjects,
        subtext: `${state.projects.length} total projects`,
        icon: FolderKanban,
        to: '/projects',
      },
      {
        label: 'Total Research Papers',
        value: state.documents.length,
        subtext: `${processedDocs} processed and indexed`,
        icon: BookOpen,
        to: '/library',
      },
      {
        label: 'Uploaded Documents',
        value: state.documents.length,
        subtext: 'Private library storage',
        icon: FileCheck2,
        to: '/upload',
      },
      {
        label: 'Recent Activity',
        value: state.activities.length,
        subtext: state.activities[0]
          ? `Last ${formatRelativeTime(state.activities[0].timestamp)}`
          : 'No activity recorded yet',
        icon: Activity,
        to: '/projects',
      },
    ];
  }, [state.projects, state.documents, state.activities]);

  const recentProjects = useMemo(
    () =>
      [...state.projects]
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 4),
    [state.projects]
  );

  const recentDocuments = useMemo(
    () =>
      [...state.documents]
        .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
        .slice(0, 5),
    [state.documents]
  );

  const papersCountByProject = useMemo(() => {
    const counts = new Map<string, number>();
    state.documents.forEach((doc) => {
      doc.projectIds.forEach((pid) => {
        counts.set(pid, (counts.get(pid) ?? 0) + 1);
      });
    });
    return counts;
  }, [state.documents]);

  const handleCreateProject = async (input: ProjectInput) => {
    try {
      const created = await createProject(input);
      showToast(`Project "${created.title}" created.`);
      navigate(`/projects/${created.id}`);
    } catch {
      showToast('Project could not be saved. Please check the project-service.');
    }
  };

  return (
    <div className="dashboard-page space-y-8">
      {/* Greeting & Quick Actions Row */}
      <section className="flex flex-col gap-5 border-b border-[#EAE7E1] pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E97861]">
            {state.user.researcherType} · {state.user.academicDomain}
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#202B3C] sm:text-4xl">
            {greeting}, {firstName}
          </h2>
          <p className="mt-1.5 text-sm text-[#6B7280] sm:text-[15px]">
            Welcome back to your research workspace.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            startIcon={<Plus className="h-4 w-4" />}
            sx={{
              bgcolor: '#E97861',
              color: '#FFFFFF',
              px: 2.25,
              height: 40,
              whiteSpace: 'nowrap',
              '&:hover': { bgcolor: '#D5644E' },
            }}
          >
            Create New Project
          </Button>
          <Button
            component={Link}
            to="/upload"
            variant="outlined"
            startIcon={<Upload className="h-4 w-4" />}
            sx={{
              borderColor: '#EAE7E1',
              bgcolor: '#FFFFFF',
              color: '#202B3C',
              px: 2,
              height: 40,
              whiteSpace: 'nowrap',
              '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
            }}
          >
            Upload Research Paper
          </Button>
          <Button
            component={Link}
            to="/library"
            variant="outlined"
            startIcon={<BookOpen className="h-4 w-4" />}
            sx={{
              borderColor: '#EAE7E1',
              bgcolor: '#FFFFFF',
              color: '#202B3C',
              px: 2,
              height: 40,
              whiteSpace: 'nowrap',
              '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
            }}
          >
            Open My Library
          </Button>
        </div>
      </section>

      {/* Statistics Strip */}
      <section aria-label="Workspace statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, subtext, icon: Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="group flex flex-col justify-between rounded-[14px] border border-[#EAE7E1] bg-white p-5 transition-colors hover:border-[#D6D0C5]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#6B7280]">{label}</p>
                <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#FAF9F6] text-[#202B3C] border border-[#EAE7E1] transition-colors group-hover:bg-[#FDF0ED] group-hover:text-[#E97861] group-hover:border-[#E97861]/30">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="font-editorial mt-3 text-3xl font-semibold text-[#202B3C] tabular-nums">
                {value}
              </p>
              <p className="mt-1 text-xs text-[#6B7280] tabular-nums">{subtext}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* My Research Projects */}
      <section aria-labelledby="dashboard-projects-heading">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3
              id="dashboard-projects-heading"
              className="font-editorial text-2xl font-semibold text-[#202B3C]"
            >
              My Research Projects
            </h3>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Your most recently updated personal studies and literature workspaces.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E97861] hover:text-[#D5644E] whitespace-nowrap"
          >
            <span>View all projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {recentProjects.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              icon={FolderPlus}
              title="No research projects yet"
              description="Start your first personal research project to track questions, organize readings, and capture study notes."
              action={
                <Button
                  variant="contained"
                  onClick={() => setCreateModalOpen(true)}
                  startIcon={<Plus className="h-4 w-4" />}
                  sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
                >
                  Create New Project
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {recentProjects.map((project) => {
              const paperCount = papersCountByProject.get(project.id) ?? 0;
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-[16px] border border-[#EAE7E1] bg-white p-5 transition-all duration-150 hover:border-[#D6D0C5] hover:shadow-[0_8px_24px_rgba(32,43,60,0.05)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#6B7280]">
                        {project.researchDomain}
                      </span>
                      <ProjectStatusLabel status={project.status} />
                    </div>

                    <Link
                      to={`/projects/${project.id}`}
                      className="font-editorial mt-2.5 block text-xl font-semibold leading-snug text-[#202B3C] transition-colors hover:text-[#E97861]"
                    >
                      {project.title}
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5F6672]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0EDE7] pt-3.5">
                    <div className="flex items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                      <span className="font-medium text-[#202B3C]">
                        {paperCount} {paperCount === 1 ? 'paper' : 'papers'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Updated {formatRelativeTime(project.updatedAt)}</span>
                    </div>

                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#202B3C] transition-colors hover:text-[#E97861] whitespace-nowrap"
                    >
                      <span>Open project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Split: Recent Documents + Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Documents */}
        <section
          aria-labelledby="dashboard-documents-heading"
          className="lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-4">
            <h3
              id="dashboard-documents-heading"
              className="font-editorial text-2xl font-semibold text-[#202B3C]"
            >
              Recent Documents
            </h3>
            <Link
              to="/library"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E97861] hover:text-[#D5644E]"
            >
              <span>Open library</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white divide-y divide-[#F0EDE7]">
            {recentDocuments.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm font-medium text-[#202B3C]">No documents uploaded yet</p>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Upload PDF manuscripts to organize them in your research library.
                </p>
                <Button
                  component={Link}
                  to="/upload"
                  size="small"
                  variant="outlined"
                  sx={{ mt: 2, borderColor: '#EAE7E1', color: '#202B3C' }}
                >
                  Upload PDF
                </Button>
              </div>
            ) : (
              recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#FAF9F6] sm:flex-row sm:items-center sm:justify-between"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="flex min-w-0 flex-1 items-start gap-3.5 text-left cursor-pointer"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#202B3C] hover:text-[#E97861]">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#6B7280] tabular-nums">
                        {doc.authors} · Uploaded {formatShortDate(doc.uploadedAt)}
                      </p>
                    </div>
                  </button>

                  <div className="shrink-0 pl-[54px] sm:pl-0">
                    <DocumentStatusLabel status={doc.processingStatus} />
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section
          aria-labelledby="dashboard-activity-heading"
          className="lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h3
              id="dashboard-activity-heading"
              className="font-editorial text-2xl font-semibold text-[#202B3C]"
            >
              Recent Activity
            </h3>
            <span className="text-xs text-[#6B7280]">Personal log</span>
          </div>

          <div className="mt-4 overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white">
            {state.activities.length === 0 ? (
              <p className="p-8 text-center text-xs text-[#6B7280]">
                Activity will appear here as you create projects and upload papers.
              </p>
            ) : (
              <ol className="divide-y divide-[#F0EDE7]">
                {state.activities.slice(0, 6).map((item) => (
                  <li key={item.id} className="px-5 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#202B3C]">{item.title}</p>
                      <span className="shrink-0 text-[11px] text-[#6B7280] tabular-nums">
                        {formatRelativeTime(item.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5F6672]">{item.detail}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      </div>

      {/* Modals */}
      <ProjectFormModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSave={handleCreateProject}
      />

      <PdfPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
