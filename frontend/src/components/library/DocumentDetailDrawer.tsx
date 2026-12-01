import { Button, Drawer, IconButton } from '@mui/material';
import {
  ExternalLink,
  FileText,
  FolderPlus,
  Pencil,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DocumentStatusLabel } from '@/components/common/StatusIndicator';
import type { LibraryDocument, ResearchProject } from '@/types/workspace';
import { formatFileSize, formatShortDate } from '@/utils/formatters';

interface DocumentDetailDrawerProps {
  document: LibraryDocument | null;
  projects: ResearchProject[];
  onClose: () => void;
  onOpenPdf: (doc: LibraryDocument) => void;
  onAddToProject: (doc: LibraryDocument) => void;
  onRename: (doc: LibraryDocument) => void;
  onRetryProcessing: (doc: LibraryDocument) => void;
  onDelete: (doc: LibraryDocument) => void;
}

export function DocumentDetailDrawer({
  document,
  projects,
  onClose,
  onOpenPdf,
  onAddToProject,
  onRename,
  onRetryProcessing,
  onDelete,
}: DocumentDetailDrawerProps) {
  const linkedProjects = document
    ? projects.filter((p) => document.projectIds.includes(p.id))
    : [];

  return (
    <Drawer
      anchor="right"
      open={Boolean(document)}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 440 },
          borderLeft: '1px solid #EAE7E1',
          bgcolor: '#FFFFFF',
        },
      }}
    >
      {document && (
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#EAE7E1] px-6 py-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="font-semibold text-[#202B3C]">{document.fileType}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatFileSize(document.fileSizeBytes)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{document.publicationYear}</span>
              </div>
              <h2 className="font-editorial mt-2 text-xl font-semibold leading-snug text-[#202B3C]">
                {document.title}
              </h2>
              <p className="mt-1 text-xs text-[#5F6672]">{document.authors}</p>
            </div>
            <IconButton size="small" onClick={onClose} aria-label="Close document details">
              <X className="h-4 w-4 text-[#6B7280]" />
            </IconButton>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            {/* Processing Status */}
            <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] px-4 py-3">
              <div>
                <p className="text-[11px] font-medium text-[#6B7280]">Processing status</p>
                <div className="mt-1">
                  <DocumentStatusLabel status={document.processingStatus} />
                </div>
              </div>
              {document.processingStatus === 'Failed' && (
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => onRetryProcessing(document)}
                  startIcon={<RefreshCw className="h-3.5 w-3.5" />}
                  sx={{
                    borderColor: '#EAE7E1',
                    color: '#202B3C',
                    bgcolor: '#FFFFFF',
                    fontSize: '0.75rem',
                  }}
                >
                  Retry
                </Button>
              )}
            </div>

            {/* Metadata Grid */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-b border-[#F0EDE7] pb-5 text-xs">
              <div>
                <dt className="text-[#6B7280]">Uploaded on</dt>
                <dd className="mt-1 font-medium text-[#202B3C] tabular-nums">
                  {formatShortDate(document.uploadedAt)}
                </dd>
              </div>
              <div>
                <dt className="text-[#6B7280]">File name</dt>
                <dd className="mt-1 truncate font-medium text-[#202B3C]" title={document.fileName}>
                  {document.fileName}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#6B7280]">DOI</dt>
                <dd className="mt-1 font-mono text-xs text-[#202B3C]">
                  {document.doi || 'Not provided'}
                </dd>
              </div>
            </dl>

            {/* Abstract / Description */}
            <div>
              <h3 className="text-xs font-semibold text-[#202B3C]">Summary &amp; Notes</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5F6672]">
                {document.abstractPreview ||
                  document.description ||
                  'No abstract preview recorded for this file.'}
              </p>
            </div>

            {/* Tags */}
            {document.tags.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-[#202B3C]">Keywords</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5F6672]">
                  {document.tags.join(' · ')}
                </p>
              </div>
            )}

            {/* Linked Projects */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-[#202B3C]">Linked Projects</h3>
                <button
                  type="button"
                  onClick={() => onAddToProject(document)}
                  className="text-xs font-semibold text-[#E97861] hover:text-[#D5644E] cursor-pointer"
                >
                  Manage links
                </button>
              </div>

              {linkedProjects.length === 0 ? (
                <p className="mt-2 text-xs text-[#6B7280]">
                  Not yet linked to a research project.
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {linkedProjects.map((project) => (
                    <li key={project.id}>
                      <Link
                        to={`/projects/${project.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between gap-2 rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#202B3C] transition-colors hover:border-[#E97861]"
                      >
                        <span className="truncate">{project.title}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="border-t border-[#EAE7E1] bg-[#FAF9F6] px-6 py-4 space-y-2.5">
            <Button
              variant="contained"
              fullWidth
              onClick={() => onOpenPdf(document)}
              startIcon={<FileText className="h-4 w-4" />}
              sx={{
                bgcolor: '#E97861',
                color: '#FFFFFF',
                height: 42,
                '&:hover': { bgcolor: '#D5644E' },
              }}
            >
              Open PDF Preview
            </Button>

            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="outlined"
                size="small"
                onClick={() => onAddToProject(document)}
                startIcon={<FolderPlus className="h-3.5 w-3.5" />}
                sx={{
                  borderColor: '#EAE7E1',
                  bgcolor: '#FFFFFF',
                  color: '#202B3C',
                  fontSize: '0.75rem',
                }}
              >
                Project
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onRename(document)}
                startIcon={<Pencil className="h-3.5 w-3.5" />}
                sx={{
                  borderColor: '#EAE7E1',
                  bgcolor: '#FFFFFF',
                  color: '#202B3C',
                  fontSize: '0.75rem',
                }}
              >
                Rename
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onDelete(document)}
                startIcon={<Trash2 className="h-3.5 w-3.5" />}
                sx={{
                  borderColor: '#F3D0D0',
                  bgcolor: '#FFFFFF',
                  color: '#C03F3F',
                  fontSize: '0.75rem',
                  '&:hover': { bgcolor: '#FCEAEA', borderColor: '#C03F3F' },
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
}
