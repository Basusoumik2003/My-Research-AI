import { useEffect, useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from '@mui/material';
import { X } from 'lucide-react';
import type { LibraryDocument, ResearchProject } from '@/types/workspace';

interface AddToProjectModalProps {
  document: LibraryDocument | null;
  projects: ResearchProject[];
  onClose: () => void;
  onSave: (documentId: string, projectIds: string[]) => void;
}

export function AddToProjectModal({
  document,
  projects,
  onClose,
  onSave,
}: AddToProjectModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (document) {
      setSelectedIds(document.projectIds);
    }
  }, [document]);

  const toggleProject = (projectId: string) => {
    setSelectedIds((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId]
    );
  };

  return (
    <Dialog
      open={Boolean(document)}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          border: '1px solid #EAE7E1',
          boxShadow: '0 20px 50px rgba(32, 43, 60, 0.16)',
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
              borderBottom: '1px solid #EAE7E1',
              px: 3,
              py: 2,
            }}
          >
            <span className="font-editorial text-xl font-semibold text-[#202B3C]">
              Link to Research Projects
            </span>
            <IconButton size="small" onClick={onClose} aria-label="Close modal">
              <X className="h-4 w-4 text-[#6B7280]" />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ px: 3, py: 2.5 }}>
            <p className="text-xs leading-relaxed text-[#6B7280]">
              Choose which projects include{' '}
              <span className="font-semibold text-[#202B3C]">{document.title}</span>.
            </p>

            {projects.length === 0 ? (
              <p className="mt-4 rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] p-4 text-xs text-[#6B7280]">
                You have not created any research projects yet.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {projects.map((project) => {
                  const checked = selectedIds.includes(project.id);
                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className={`flex w-full items-center gap-2.5 rounded-[10px] border px-3 py-2 text-left transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#E97861]/50 bg-[#FDF0ED]/50'
                            : 'border-[#EAE7E1] bg-white hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <Checkbox
                          checked={checked}
                          size="small"
                          tabIndex={-1}
                          sx={{ p: 0.25, color: '#9CA3AF', '&.Mui-checked': { color: '#E97861' } }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#202B3C]">
                            {project.title}
                          </p>
                          <p className="truncate text-[11px] text-[#6B7280]">
                            {project.researchDomain}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </DialogContent>

          <DialogActions sx={{ borderTop: '1px solid #EAE7E1', px: 3, py: 2, gap: 1 }}>
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                onSave(document.id, selectedIds);
                onClose();
              }}
              sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
            >
              Save Links
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}
