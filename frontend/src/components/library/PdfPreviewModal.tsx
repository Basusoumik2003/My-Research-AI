import { useEffect, useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { FileText, X } from 'lucide-react';
import { getDownloadUrl } from '@/api/services/documents.api';
import type { LibraryDocument } from '@/types/workspace';
import { formatFileSize, formatShortDate } from '@/utils/formatters';

interface PdfPreviewModalProps {
  document: LibraryDocument | null;
  onClose: () => void;
}

export function PdfPreviewModal({ document, onClose }: PdfPreviewModalProps) {
  const [downloadUrl, setDownloadUrl] = useState<string>();
  const [downloadError, setDownloadError] = useState<string>();

  useEffect(() => {
    let active = true;
    setDownloadUrl(undefined);
    setDownloadError(undefined);
    if (!document) return () => { active = false; };

    getDownloadUrl(document.id)
      .then((response) => {
        if (active) setDownloadUrl((response.data as { data?: { url?: string } }).data?.url);
      })
      .catch(() => {
        if (active) setDownloadError('The stored PDF preview could not be loaded.');
      });

    return () => { active = false; };
  }, [document?.id]);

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
            <IconButton size="small" onClick={onClose} aria-label="Close PDF preview">
              <X className="h-4 w-4 text-[#6B7280]" />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ p: 0, flex: 1, bgcolor: '#F0EDE7', overflow: 'hidden' }}>
            {downloadUrl ? (
              <iframe src={downloadUrl} title={document.title} className="h-full w-full border-0" />
            ) : downloadError ? (
              <div className="flex h-full items-center justify-center px-6 text-sm text-[#C03F3F]">
                {downloadError}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#6B7280]">
                Loading PDF preview…
              </div>
            )}
          </DialogContent>

          <div className="flex items-center justify-between border-t border-[#EAE7E1] bg-white px-6 py-3">
            <span className="text-xs text-[#6B7280] tabular-nums">{document.fileType}</span>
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
