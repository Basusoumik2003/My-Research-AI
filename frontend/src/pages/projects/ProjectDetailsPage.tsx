import { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tab,
  Tabs,
  TextField,
  Tooltip,
} from '@mui/material';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  FileText,
  FolderOpen,
  Link2,
  Pencil,
  Plus,
  StickyNote,
  Trash2,
  Unlink,
  Upload,
  X,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import {
  DocumentStatusLabel,
  ProjectStatusLabel,
} from '@/components/common/StatusIndicator';
import { PdfPreviewModal } from '@/components/library/PdfPreviewModal';
import { ProjectFormModal } from '@/components/projects/ProjectFormModal';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { listProjectNotes } from '@/api/services/projects.api';
import type { LibraryDocument, ProjectInput, ProjectNote } from '@/types/workspace';
import { formatFileSize, formatRelativeTime, formatShortDate } from '@/utils/formatters';

type DetailTab = 'overview' | 'papers' | 'documents' | 'notes';

export function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const {
    state,
    updateProject,
    setDocumentProjects,
    addProjectNote,
    updateProjectNote,
    deleteProjectNote,
  } = useWorkspace();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [linkPaperOpen, setLinkPaperOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<LibraryDocument | null>(null);

  // Notes state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [editingNote, setEditingNote] = useState<ProjectNote | null>(null);
  const [deletingNote, setDeletingNote] = useState<ProjectNote | null>(null);
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => {
    if (!projectId) return;
    let active = true;
    listProjectNotes(projectId, { limit: 1 })
      .then(({ data }) => { if (active) setNoteCount(data.data?.pagination && typeof data.data.pagination === 'object' && data.data.pagination !== null && 'total' in data.data.pagination ? Number((data.data.pagination as { total?: number }).total ?? 0) : (data.data?.items.length ?? 0)); })
      .catch(() => { if (active) setNoteCount(0); });
    return () => { active = false; };
  }, [projectId]);

  const project = useMemo(
    () => state.projects.find((p) => p.id === projectId) ?? null,
    [state.projects, projectId]
  );

  const linkedDocuments = useMemo(
    () =>
      project
        ? state.documents.filter((doc) => doc.projectIds.includes(project.id))
        : [],
    [state.documents, project]
  );

  const unlinkedDocuments = useMemo(
    () =>
      project
        ? state.documents.filter((doc) => !doc.projectIds.includes(project.id))
        : [],
    [state.documents, project]
  );

  if (!project) {
    return (
      <EmptyState
        icon={FolderOpen}
        title="Project not found"
        description="This research project may have been deleted or the URL is no longer valid."
        action={
          <Button
            component={Link}
            to="/projects"
            variant="contained"
            sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
          >
            Back to My Projects
          </Button>
        }
      />
    );
  }

  const handleSaveProject = async (input: ProjectInput) => {
    try {
      await updateProject(project.id, input);
      showToast('Project details updated.');
    } catch {
      showToast('Project could not be updated.');
    }
  };

  const handleLinkDocument = (doc: LibraryDocument) => {
    setDocumentProjects(doc.id, [...doc.projectIds, project.id]);
    showToast(`Linked "${doc.title}" to this project.`);
  };

  const handleUnlinkDocument = (doc: LibraryDocument) => {
    setDocumentProjects(
      doc.id,
      doc.projectIds.filter((id) => id !== project.id)
    );
    showToast(`Removed "${doc.title}" from this project.`, 'info');
  };

  const handleSaveNote = (event: React.FormEvent) => {
    event.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) {
      showToast('Please enter both a note title and body.', 'warning');
      return;
    }

    if (editingNote) {
      updateProjectNote(project.id, editingNote.id, noteTitle, noteContent);
      showToast('Note updated.');
      setEditingNote(null);
    } else {
      addProjectNote(project.id, noteTitle, noteContent);
      showToast('Research note saved.');
    }

    setNoteTitle('');
    setNoteContent('');
  };

  const startEditingNote = (note: ProjectNote) => {
    setEditingNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
  };

  const cancelEditingNote = () => {
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
  };

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] transition-colors hover:text-[#202B3C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to My Projects</span>
      </Link>

      {/* Project Header Card */}
      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
              <span className="font-semibold text-[#202B3C]">{project.researchDomain}</span>
              <span aria-hidden="true">·</span>
              <ProjectStatusLabel status={project.status} />
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Started {formatShortDate(project.startDate)}
              </span>
            </div>

            <h2 className="font-editorial mt-2.5 text-2xl font-semibold leading-snug text-[#202B3C] sm:text-3xl">
              {project.title}
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5F6672]">
              {project.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button
              variant="outlined"
              onClick={() => navigate(`/upload?projectId=${project.id}`)}
              startIcon={<Upload className="h-4 w-4" />}
              sx={{
                borderColor: '#EAE7E1',
                color: '#202B3C',
                height: 40,
                whiteSpace: 'nowrap',
                '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
              }}
            >
              Upload PDF
            </Button>
            <Button
              variant="contained"
              onClick={() => setEditModalOpen(true)}
              startIcon={<Pencil className="h-4 w-4" />}
              sx={{
                bgcolor: '#E97861',
                color: '#FFFFFF',
                height: 40,
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#D5644E' },
              }}
            >
              Edit Project
            </Button>
          </div>
        </div>

        {/* Workspace Tabs */}
        <div className="mt-6 border-t border-[#F0EDE7] pt-2">
          <Tabs
            value={activeTab}
            onChange={(_, val) => {
              if (val === 'notes') {
                navigate(`/notes?projectId=${project.id}`);
                return;
              }
              setActiveTab(val as DetailTab);
            }}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 42,
              '& .MuiTabs-indicator': { bgcolor: '#E97861', height: 2.5 },
              '& .MuiTab-root': {
                minHeight: 42,
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.875rem',
                color: '#6B7280',
                '&.Mui-selected': { color: '#202B3C' },
              },
            }}
          >
            <Tab value="overview" label="Overview" />
            <Tab value="papers" label={`Documents (${linkedDocuments.length})`} />
            <Tab value="documents" label={`Documents (${linkedDocuments.length})`} />
            <Tab value="notes" label={`Notes (${noteCount})`} />
          </Tabs>
        </div>
      </section>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
                Research Objectives
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                {project.objectives || 'No research objectives documented yet.'}
              </p>
            </section>

            <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
                Research Questions
              </h3>
              {project.researchQuestions.length === 0 ? (
                <p className="mt-2.5 text-sm text-[#6B7280]">
                  Add guiding research questions via Edit Project to anchor your literature review.
                </p>
              ) : (
                <ol className="mt-3 space-y-3">
                  {project.researchQuestions.map((question, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 border-b border-[#F0EDE7] pb-3 last:border-b-0 last:pb-0 text-sm leading-relaxed text-[#202B3C]"
                    >
                      <span className="font-editorial text-sm font-semibold text-[#E97861] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>

          {/* Overview Metadata Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#202B3C]">
                Project Metadata
              </h3>
              <dl className="mt-4 space-y-3.5 text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EDE7] pb-2.5">
                  <dt className="text-[#6B7280]">Research domain</dt>
                  <dd className="font-semibold text-[#202B3C] text-right">
                    {project.researchDomain}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EDE7] pb-2.5">
                  <dt className="text-[#6B7280]">Created date</dt>
                  <dd className="font-medium text-[#202B3C] tabular-nums">
                    {formatShortDate(project.createdAt)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EDE7] pb-2.5">
                  <dt className="text-[#6B7280]">Last updated</dt>
                  <dd className="font-medium text-[#202B3C] tabular-nums">
                    {formatRelativeTime(project.updatedAt)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#F0EDE7] pb-2.5">
                  <dt className="text-[#6B7280]">Linked papers</dt>
                  <dd className="font-semibold text-[#202B3C] tabular-nums">
                    {linkedDocuments.length}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B7280]">Saved notes</dt>
                  <dd className="font-semibold text-[#202B3C] tabular-nums">
                    {noteCount}
                  </dd>
                </div>
              </dl>

              {project.keywords.length > 0 && (
                <div className="mt-5 border-t border-[#F0EDE7] pt-4">
                  <p className="text-xs font-semibold text-[#202B3C]">Keywords</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F6672]">
                    {project.keywords.join(' · ')}
                  </p>
                </div>
              )}
            </section>
          </aside>
        </div>
      )}

      {/* Tab 2: Papers */}
      {activeTab === 'papers' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
                Linked Research Documents
              </h3>
              <p className="text-xs text-[#6B7280]">
                Documents associated with this research project.
              </p>
            </div>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setLinkPaperOpen(true)}
              startIcon={<Link2 className="h-4 w-4" />}
              sx={{
                borderColor: '#EAE7E1',
                bgcolor: '#FFFFFF',
                color: '#202B3C',
                height: 38,
              }}
            >
              Link from Library
            </Button>
          </div>

          {linkedDocuments.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No papers linked to this project"
              description="Link existing manuscripts from My Library or upload new PDFs directly into this workspace."
              action={
                <div className="flex flex-wrap justify-center gap-2.5">
                  <Button
                    variant="contained"
                    onClick={() => setLinkPaperOpen(true)}
                    sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
                  >
                    Link from Library
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate(`/upload?projectId=${project.id}`)}
                    sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
                  >
                    Upload Paper
                  </Button>
                </div>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {linkedDocuments.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col justify-between rounded-[14px] border border-[#EAE7E1] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                      <span className="tabular-nums">{doc.publicationYear}</span>
                      <DocumentStatusLabel status={doc.processingStatus} />
                    </div>
                    <h4 className="font-editorial mt-2 text-lg font-semibold leading-snug text-[#202B3C]">
                      {doc.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#5F6672]">{doc.authors}</p>
                    {doc.doi && (
                      <p className="mt-1 font-mono text-[11px] text-[#6B7280]">DOI: {doc.doi}</p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0EDE7] pt-3">
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => setPreviewDoc(doc)}
                      sx={{ color: '#E97861', fontWeight: 600, px: 0 }}
                    >
                      Open PDF Preview
                    </Button>
                    <Tooltip title="Unlink paper from project">
                      <IconButton
                        size="small"
                        onClick={() => handleUnlinkDocument(doc)}
                        aria-label={`Unlink ${doc.title}`}
                        sx={{ color: '#6B7280', '&:hover': { color: '#C03F3F' } }}
                      >
                        <Unlink className="h-4 w-4" />
                      </IconButton>
                    </Tooltip>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 3: Documents */}
      {activeTab === 'documents' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
                Project Documents
              </h3>
              <p className="text-xs text-[#6B7280]">
                Uploaded PDF and DOCX files attached to this project.
              </p>
            </div>
            <Button
              variant="contained"
              size="small"
              onClick={() => navigate(`/upload?projectId=${project.id}`)}
              startIcon={<Upload className="h-4 w-4" />}
              sx={{
                bgcolor: '#E97861',
                height: 38,
                '&:hover': { bgcolor: '#D5644E' },
              }}
            >
              Upload Document
            </Button>
          </div>

          {linkedDocuments.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No documents uploaded for this project"
              description="Upload PDF research manuscripts and link them directly to this project."
              action={
                <Button
                  variant="contained"
                  onClick={() => navigate(`/upload?projectId=${project.id}`)}
                  sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
                >
                  Upload Document
                </Button>
              }
            />
          ) : (
            <div className="overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white divide-y divide-[#F0EDE7]">
              {linkedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#202B3C]">
                        {doc.fileName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
                        {doc.fileType} · {formatFileSize(doc.fileSizeBytes)} · Uploaded{' '}
                        {formatShortDate(doc.uploadedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <DocumentStatusLabel status={doc.processingStatus} />
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => setPreviewDoc(doc)}
                      sx={{ borderColor: '#EAE7E1', color: '#202B3C', fontSize: '0.75rem' }}
                    >
                      Open
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 4: Personal Notes */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Note Editor */}
          <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6 lg:col-span-5">
            <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
              {editingNote ? 'Edit Research Note' : 'New Personal Note'}
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Capture reading takeaways, experimental observations, or synthesis reminders.
            </p>

            <form onSubmit={handleSaveNote} className="mt-4 space-y-3.5">
              <TextField
                label="Note title"
                placeholder="e.g. Methodology caveats across 2025 papers"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                fullWidth
                size="small"
              />
              <TextField
                label="Note content"
                placeholder="Write your research observations..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                fullWidth
                multiline
                minRows={5}
                size="small"
              />
              <div className="flex items-center gap-2 pt-1">
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Plus className="h-4 w-4" />}
                  sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
                >
                  {editingNote ? 'Update Note' : 'Save Note'}
                </Button>
                {editingNote && (
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={cancelEditingNote}
                    sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </section>

          {/* Saved Notes List */}
          <section className="space-y-3.5 lg:col-span-7">
            {project.notes.length === 0 ? (
              <EmptyState
                icon={StickyNote}
                title="No project notes yet"
                description="Use the editor on the left to save personal reading notes and methodological reminders."
              />
            ) : (
              project.notes.map((note) => (
                <article
                  key={note.id}
                  className="rounded-[16px] border border-[#EAE7E1] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-editorial text-lg font-semibold text-[#202B3C]">
                        {note.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
                        Updated {formatRelativeTime(note.updatedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tooltip title="Edit note">
                        <IconButton
                          size="small"
                          onClick={() => startEditingNote(note)}
                          aria-label={`Edit note ${note.title}`}
                        >
                          <Pencil className="h-4 w-4 text-[#5F6672]" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete note">
                        <IconButton
                          size="small"
                          onClick={() => setDeletingNote(note)}
                          aria-label={`Delete note ${note.title}`}
                          sx={{ '&:hover': { color: '#C03F3F', bgcolor: '#FCEAEA' } }}
                        >
                          <Trash2 className="h-4 w-4 text-[#5F6672]" />
                        </IconButton>
                      </Tooltip>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#4B5563]">
                    {note.content}
                  </p>
                </article>
              ))
            )}
          </section>
        </div>
      )}

      {/* Link Papers Modal */}
      <Dialog
        open={linkPaperOpen}
        onClose={() => setLinkPaperOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: '16px', border: '1px solid #EAE7E1' },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #EAE7E1',
          }}
        >
          <span className="font-editorial text-xl font-semibold text-[#202B3C]">
            Link Papers from My Library
          </span>
          <IconButton size="small" onClick={() => setLinkPaperOpen(false)}>
            <X className="h-4 w-4 text-[#6B7280]" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ py: 2.5 }}>
          {unlinkedDocuments.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#6B7280]">
              All papers in your library are already linked to this project.
            </p>
          ) : (
            <ul className="divide-y divide-[#F0EDE7]">
              {unlinkedDocuments.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#202B3C]">{doc.title}</p>
                    <p className="truncate text-xs text-[#6B7280]">
                      {doc.authors} · {doc.publicationYear}
                    </p>
                  </div>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => handleLinkDocument(doc)}
                    sx={{ borderColor: '#EAE7E1', color: '#202B3C', shrink: 0 }}
                  >
                    Link
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </DialogContent>
        <DialogActions sx={{ borderTop: '1px solid #EAE7E1', px: 3, py: 1.5 }}>
          <Button onClick={() => setLinkPaperOpen(false)} sx={{ color: '#202B3C' }}>
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Project Modal */}
      <ProjectFormModal
        open={editModalOpen}
        initialProject={project}
        onClose={() => setEditModalOpen(false)}
        onSave={handleSaveProject}
      />

      {/* Delete Note Confirmation */}
      <ConfirmDialog
        open={Boolean(deletingNote)}
        title="Delete note?"
        description={
          deletingNote
            ? `Remove "${deletingNote.title}" from this project workspace?`
            : ''
        }
        confirmLabel="Delete Note"
        onConfirm={() => {
          if (deletingNote) {
            deleteProjectNote(project.id, deletingNote.id);
            showToast('Note deleted.', 'info');
            if (editingNote?.id === deletingNote.id) {
              cancelEditingNote();
            }
          }
        }}
        onClose={() => setDeletingNote(null)}
      />

      <PdfPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
