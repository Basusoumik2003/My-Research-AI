import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Tooltip,
} from '@mui/material';
import {
  BookOpen,
  Eye,
  FileText,
  FolderPlus,
  LayoutGrid,
  List,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { CardGridSkeleton, DocumentListSkeleton } from '@/components/common/PageSkeleton';
import { DocumentStatusLabel } from '@/components/common/StatusIndicator';
import { AddToProjectModal } from '@/components/library/AddToProjectModal';
import { DocumentDetailDrawer } from '@/components/library/DocumentDetailDrawer';
import { PdfPreviewModal } from '@/components/library/PdfPreviewModal';
import { RenameDocumentModal } from '@/components/library/RenameDocumentModal';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type {
  DocumentFileType,
  DocumentProcessingStatus,
  LibraryDocument,
} from '@/types/workspace';
import { formatFileSize, formatShortDate } from '@/utils/formatters';

type TypeFilter = 'All' | DocumentFileType;
type StatusFilter = 'All' | DocumentProcessingStatus;
type SortOption = 'date_desc' | 'date_asc' | 'title_asc' | 'year_desc';

export function LibraryPage() {
  const {
    state,
    updatePreferences,
    renameDocument,
    setDocumentProjects,
    updateDocumentStatus,
    deleteDocument,
    refreshDocuments,
  } = useWorkspace();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const viewMode = state.preferences.libraryViewMode;
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('date_desc');

  // Realistic loading & recoverable error state support
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Interactive modals/drawers
  const [detailDocId, setDetailDocId] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<LibraryDocument | null>(null);
  const [linkingDoc, setLinkingDoc] = useState<LibraryDocument | null>(null);
  const [renamingDoc, setRenamingDoc] = useState<LibraryDocument | null>(null);
  const [deletingDoc, setDeletingDoc] = useState<LibraryDocument | null>(null);

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setSearchQuery(qParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 240);
    return () => window.clearTimeout(timer);
  }, []);

  const detailDoc = useMemo(
    () => state.documents.find((d) => d.id === detailDocId) ?? null,
    [state.documents, detailDocId]
  );

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = state.documents.filter((doc) => {
      const matchesType = typeFilter === 'All' || doc.fileType === typeFilter;
      const matchesStatus =
        statusFilter === 'All' || doc.processingStatus === statusFilter;
      const matchesSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.authors.toLowerCase().includes(q) ||
        (doc.doi && doc.doi.toLowerCase().includes(q)) ||
        doc.tags.some((t) => t.toLowerCase().includes(q));

      return matchesType && matchesStatus && matchesSearch;
    });

    return matches.sort((a, b) => {
      switch (sortBy) {
        case 'date_asc':
          return new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        case 'title_asc':
          return a.title.localeCompare(b.title);
        case 'year_desc':
          return b.publicationYear - a.publicationYear;
        case 'date_desc':
        default:
          return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
      }
    });
  }, [state.documents, searchQuery, typeFilter, statusFilter, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setTypeFilter('All');
    setStatusFilter('All');
    if (searchParams.has('q')) {
      searchParams.delete('q');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleRefreshLibrary = () => {
    setLoadError(null);
    setIsLoading(true);
    refreshDocuments()
      .catch(() => setLoadError('Library could not be refreshed.'))
      .finally(() => setIsLoading(false));
  };

  const handleRetryProcessing = (doc: LibraryDocument) => {
    updateDocumentStatus(doc.id, 'Extracting text');
    showToast(`Retrying simulated processing for "${doc.title}"...`, 'info');
    window.setTimeout(() => {
      updateDocumentStatus(doc.id, 'Extracting metadata');
    }, 800);
    window.setTimeout(() => {
      updateDocumentStatus(doc.id, 'Processing completed');
      showToast(`"${doc.title}" completed simulated processing.`);
    }, 1700);
  };

  const handleRenameSave = async (documentId: string, title: string, authors: string) => {
    try {
      await renameDocument(documentId, title, authors);
      showToast('Document metadata updated.');
    } catch {
      showToast('Document metadata could not be updated.');
    }
  };

  const handleLinksSave = async (documentId: string, projectIds: string[]) => {
    try {
      await setDocumentProjects(documentId, projectIds);
      showToast('Updated project links.');
    } catch {
      showToast('Project link could not be updated.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingDoc) return;
    const title = deletingDoc.title;
    if (detailDocId === deletingDoc.id) setDetailDocId(null);
    try {
      await deleteDocument(deletingDoc.id);
      showToast(`Deleted "${title}" from My Library.`, 'info');
      setDeletingDoc(null);
    } catch {
      showToast('Document could not be deleted.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#202B3C]">My Library</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Search, inspect, and organize all manuscripts uploaded to your personal workspace.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Tooltip title="Refresh library view">
            <IconButton
              onClick={handleRefreshLibrary}
              aria-label="Refresh library"
              sx={{
                height: 42,
                width: 42,
                borderRadius: '10px',
                border: '1px solid #EAE7E1',
                bgcolor: '#FFFFFF',
                color: '#202B3C',
              }}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </IconButton>
          </Tooltip>
          <Button
            component={Link}
            to="/upload"
            variant="contained"
            startIcon={<Upload className="h-4 w-4" />}
            sx={{
              bgcolor: '#E97861',
              color: '#FFFFFF',
              px: 2.5,
              height: 42,
              whiteSpace: 'nowrap',
              '&:hover': { bgcolor: '#D5644E' },
            }}
          >
            Upload Paper
          </Button>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-[14px] border border-[#EAE7E1] bg-white p-3.5 xl:flex-row xl:items-center xl:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 xl:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by paper title, author, or DOI..."
            aria-label="Search library documents"
            className="h-10 w-full rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] pl-9 pr-8 text-sm text-[#202B3C] placeholder:text-[#777777] focus:border-[#E97861] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#202B3C] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Select Filters + View Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel id="lib-type-label">File type</InputLabel>
            <Select
              labelId="lib-type-label"
              label="File type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              sx={{ height: 40, fontSize: '0.82rem' }}
            >
              <MenuItem value="All">All types</MenuItem>
              <MenuItem value="PDF">PDF</MenuItem>
              <MenuItem value="DOCX">DOCX</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 175 }}>
            <InputLabel id="lib-status-label">Processing status</InputLabel>
            <Select
              labelId="lib-status-label"
              label="Processing status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              sx={{ height: 40, fontSize: '0.82rem' }}
            >
              <MenuItem value="All">All statuses</MenuItem>
              <MenuItem value="Uploaded">Uploaded</MenuItem>
              <MenuItem value="Extracting text">Extracting text</MenuItem>
              <MenuItem value="Extracting metadata">Extracting metadata</MenuItem>
              <MenuItem value="Processing completed">Processing completed</MenuItem>
              <MenuItem value="Failed">Failed</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 165 }}>
            <InputLabel id="lib-sort-label">Sort by</InputLabel>
            <Select
              labelId="lib-sort-label"
              label="Sort by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              sx={{ height: 40, fontSize: '0.82rem' }}
            >
              <MenuItem value="date_desc">Newest uploaded</MenuItem>
              <MenuItem value="date_asc">Oldest uploaded</MenuItem>
              <MenuItem value="year_desc">Publication year</MenuItem>
              <MenuItem value="title_asc">Title (A–Z)</MenuItem>
            </Select>
          </FormControl>

          <div className="flex items-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] p-0.5">
            <Tooltip title="List view">
              <IconButton
                size="small"
                aria-label="List view"
                onClick={() => updatePreferences({ libraryViewMode: 'list' })}
                sx={{
                  borderRadius: '8px',
                  bgcolor: viewMode === 'list' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'list' ? '#E97861' : '#6B7280',
                }}
              >
                <List className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Grid view">
              <IconButton
                size="small"
                aria-label="Grid view"
                onClick={() => updatePreferences({ libraryViewMode: 'grid' })}
                sx={{
                  borderRadius: '8px',
                  bgcolor: viewMode === 'grid' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'grid' ? '#E97861' : '#6B7280',
                }}
              >
                <LayoutGrid className="h-4 w-4" />
              </IconButton>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#6B7280] tabular-nums">
        <span>
          Showing {filteredDocuments.length} of {state.documents.length}{' '}
          {state.documents.length === 1 ? 'document' : 'documents'}
        </span>
        {(searchQuery || typeFilter !== 'All' || statusFilter !== 'All') && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="font-semibold text-[#E97861] hover:text-[#D5644E] cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Error State */}
      {loadError && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={handleRefreshLibrary}>
              Retry
            </Button>
          }
          sx={{ borderRadius: '12px' }}
        >
          {loadError}
        </Alert>
      )}

      {/* Loading / Empty / Data Views */}
      {isLoading ? (
        viewMode === 'grid' ? (
          <CardGridSkeleton count={6} />
        ) : (
          <DocumentListSkeleton rows={5} />
        )
      ) : state.documents.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Your research library is empty"
          description="Upload PDF research papers to keep your scholarly reading organized and linked across projects."
          action={
            <Button
              component={Link}
              to="/upload"
              variant="contained"
              startIcon={<Upload className="h-4 w-4" />}
              sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
            >
              Upload Your First Paper
            </Button>
          }
        />
      ) : filteredDocuments.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No documents match your search"
          description="Try broadening your search terms or clearing the active file type and status filters."
          action={
            <Button
              variant="outlined"
              onClick={handleClearFilters}
              sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
            >
              Clear Filters
            </Button>
          }
        />
      ) : viewMode === 'list' ? (
        <div className="overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white divide-y divide-[#F0EDE7]">
          {filteredDocuments.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-[#FAF9F6]/70 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  aria-label={`Open PDF preview for ${doc.title}`}
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861] transition-colors hover:border-[#E97861] cursor-pointer"
                >
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setDetailDocId(doc.id)}
                    className="block max-w-full truncate text-left text-[15px] font-semibold text-[#202B3C] transition-colors hover:text-[#E97861] cursor-pointer"
                  >
                    {doc.title}
                  </button>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B7280] tabular-nums">
                    <span className="font-medium text-[#4B5563]">{doc.authors}</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.publicationYear}</span>
                    {doc.doi && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]">DOI: {doc.doi}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>
                      {doc.fileType} ({formatFileSize(doc.fileSizeBytes)})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Uploaded {formatShortDate(doc.uploadedAt)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pl-[54px] lg:pl-0">
                <div className="flex items-center gap-2">
                  <DocumentStatusLabel status={doc.processingStatus} />
                  {doc.processingStatus === 'Failed' && (
                    <Tooltip title="Retry simulated processing">
                      <IconButton
                        size="small"
                        onClick={() => handleRetryProcessing(doc)}
                        aria-label={`Retry processing ${doc.title}`}
                        sx={{ color: '#C03F3F' }}
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </IconButton>
                    </Tooltip>
                  )}
                </div>

                <div className="flex items-center gap-0.5">
                  <Tooltip title="View details">
                    <IconButton
                      size="small"
                      onClick={() => setDetailDocId(doc.id)}
                      aria-label={`View details for ${doc.title}`}
                    >
                      <Eye className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Open PDF">
                    <IconButton
                      size="small"
                      onClick={() => setPreviewDoc(doc)}
                      aria-label={`Open PDF for ${doc.title}`}
                    >
                      <FileText className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Add to project">
                    <IconButton
                      size="small"
                      onClick={() => setLinkingDoc(doc)}
                      aria-label={`Add ${doc.title} to project`}
                    >
                      <FolderPlus className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Rename">
                    <IconButton
                      size="small"
                      onClick={() => setRenamingDoc(doc)}
                      aria-label={`Rename ${doc.title}`}
                    >
                      <Pencil className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => setDeletingDoc(doc)}
                      aria-label={`Delete ${doc.title}`}
                      sx={{ '&:hover': { color: '#C03F3F', bgcolor: '#FCEAEA' } }}
                    >
                      <Trash2 className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredDocuments.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-[16px] border border-[#EAE7E1] bg-white p-5 transition-all hover:border-[#D6D0C5] hover:shadow-[0_8px_24px_rgba(32,43,60,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] tabular-nums">
                  <span className="font-semibold text-[#202B3C]">
                    {doc.fileType} · {formatFileSize(doc.fileSizeBytes)}
                  </span>
                  <DocumentStatusLabel status={doc.processingStatus} />
                </div>

                <button
                  type="button"
                  onClick={() => setDetailDocId(doc.id)}
                  className="font-editorial mt-3 block text-left text-lg font-semibold leading-snug text-[#202B3C] transition-colors hover:text-[#E97861] cursor-pointer"
                >
                  {doc.title}
                </button>

                <p className="mt-1.5 text-xs text-[#5F6672]">
                  {doc.authors} · <span className="tabular-nums">{doc.publicationYear}</span>
                </p>

                {doc.doi && (
                  <p className="mt-1 truncate font-mono text-[11px] text-[#6B7280]">
                    DOI: {doc.doi}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#F0EDE7] pt-3.5">
                <span className="text-[11px] text-[#6B7280] tabular-nums">
                  {formatShortDate(doc.uploadedAt)}
                </span>

                <div className="flex items-center gap-0.5">
                  <Tooltip title="View details">
                    <IconButton size="small" onClick={() => setDetailDocId(doc.id)}>
                      <Eye className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Open PDF">
                    <IconButton size="small" onClick={() => setPreviewDoc(doc)}>
                      <FileText className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Add to project">
                    <IconButton size="small" onClick={() => setLinkingDoc(doc)}>
                      <FolderPlus className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Rename">
                    <IconButton size="small" onClick={() => setRenamingDoc(doc)}>
                      <Pencil className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => setDeletingDoc(doc)}
                      sx={{ '&:hover': { color: '#C03F3F', bgcolor: '#FCEAEA' } }}
                    >
                      <Trash2 className="h-4 w-4 text-[#5F6672]" />
                    </IconButton>
                  </Tooltip>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Drawers & Modals */}
      <DocumentDetailDrawer
        document={detailDoc}
        projects={state.projects}
        onClose={() => setDetailDocId(null)}
        onOpenPdf={(doc) => setPreviewDoc(doc)}
        onAddToProject={(doc) => setLinkingDoc(doc)}
        onRename={(doc) => setRenamingDoc(doc)}
        onRetryProcessing={handleRetryProcessing}
        onDelete={(doc) => setDeletingDoc(doc)}
      />

      <PdfPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />

      <AddToProjectModal
        document={linkingDoc}
        projects={state.projects}
        onClose={() => setLinkingDoc(null)}
        onSave={handleLinksSave}
      />

      <RenameDocumentModal
        document={renamingDoc}
        onClose={() => setRenamingDoc(null)}
        onSave={handleRenameSave}
      />

      <ConfirmDialog
        open={Boolean(deletingDoc)}
        title="Delete document from library?"
        description={
          deletingDoc
            ? `Permanently remove "${deletingDoc.title}" from your personal library and unlink it from all projects?`
            : ''
        }
        confirmLabel="Delete Document"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingDoc(null)}
      />
    </div>
  );
}
