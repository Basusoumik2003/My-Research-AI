import { useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { FileText, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getSessionDocumentBlobUrl } from '@/services/storage';
import type { LibraryDocument } from '@/types/workspace';
import { formatFileSize, formatShortDate } from '@/utils/formatters';

interface PdfPreviewModalProps {
  document: LibraryDocument | null;
  onClose: () => void;
}

export function PdfPreviewModal({ document, onClose }: PdfPreviewModalProps) {
  const [zoom, setZoom] = useState(100);
  const blobUrl = document ? getSessionDocumentBlobUrl(document.id) : undefined;

  return (
    <Dialog
      open={Boolean(document)}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '18px',
          border: '1px solid #EAE7E1',
          height: { xs: '88vh', md: '84vh' },
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {document && (
        <>
          <DialogTitle
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              borderBottom: '1px solid #EAE7E1',
              px: 3,
              py: 2,
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FDF0ED] text-[#E97861]">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-[#202B3C]">{document.title}</p>
                <p className="truncate text-xs font-normal text-[#6B7280] tabular-nums">
                  {document.fileName} · {formatFileSize(document.fileSizeBytes)} · Uploaded{' '}
                  {formatShortDate(document.uploadedAt)}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {!blobUrl && (
                <>
                  <IconButton
                    size="small"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(80, z - 10))}
                  >
                    <ZoomOut className="h-4 w-4 text-[#4B5563]" />
                  </IconButton>
                  <span className="w-11 text-center text-xs font-medium text-[#4B5563] tabular-nums">
                    {zoom}%
                  </span>
                  <IconButton
                    size="small"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(130, z + 10))}
                  >
                    <ZoomIn className="h-4 w-4 text-[#4B5563]" />
                  </IconButton>
                </>
              )}
              <IconButton size="small" onClick={onClose} aria-label="Close PDF preview">
                <X className="h-4 w-4 text-[#6B7280]" />
              </IconButton>
            </div>
          </DialogTitle>

          <DialogContent sx={{ p: 0, flex: 1, bgcolor: '#F0EDE7', overflow: 'auto' }}>
            {blobUrl ? (
              <iframe
                src={blobUrl}
                title={document.title}
                className="h-full w-full border-0"
              />
            ) : (
              <div className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
                <div
                  className={`mx-auto rounded-[12px] border border-[#EAE7E1] bg-white p-8 shadow-[0_8px_24px_rgba(32,43,60,0.06)] sm:p-12 origin-top transition-transform duration-150 ${
                    zoom <= 80
                      ? 'scale-90'
                      : zoom <= 90
                        ? 'scale-95'
                        : zoom === 100
                          ? 'scale-100'
                          : zoom <= 110
                            ? 'scale-105'
                            : 'scale-110'
                  }`}
                >
                  <div className="border-b border-[#EAE7E1] pb-5">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E97861]">
                      Manuscript Reader Preview · {document.publicationYear}
                    </p>
                    <h3 className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#202B3C] sm:text-3xl">
                      {document.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium text-[#4B5563]">{document.authors}</p>
                    {document.doi && (
                      <p className="mt-1 font-mono text-xs text-[#6B7280]">DOI: {document.doi}</p>
                    )}
                  </div>

                  <div className="mt-6 space-y-5 text-sm leading-[1.78] text-[#202B3C]">
                    <div>
                      <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7280]">
                        Abstract
                      </h4>
                      <p className="mt-2 text-[#374151]">
                        {document.abstractPreview ||
                          document.description ||
                          'Document metadata is saved in your personal library. Upload a local PDF in this session to preview its full embedded pages.'}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#5F6672]">
                      <p className="font-semibold text-[#202B3C]">Phase 1 Local Preview Mode</p>
                      <p className="mt-1">
                        Seeded library entries display structured scholarly metadata without
                        storing binary PDF payloads in browser localStorage. Any PDF you upload
                        during this session opens directly in the embedded PDF viewer above.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>

          <div className="flex items-center justify-between border-t border-[#EAE7E1] bg-white px-6 py-3">
            <span className="text-xs text-[#6B7280] tabular-nums">
              {document.pageCount ? `${document.pageCount} pages` : document.fileType}
            </span>
            <Button
              variant="outlined"
              size="small"
              onClick={onClose}
              sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
            >
              Close Preview
            </Button>
          </div>
        </>
      )}
    </Dialog>
  );
}
