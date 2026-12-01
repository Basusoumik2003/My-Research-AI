import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from '@mui/material';
import { X } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import type { LibraryDocument } from '@/types/workspace';

const renameSchema = z.object({
  title: z.string().trim().min(3, 'Document title must be at least 3 characters.'),
  authors: z.string().trim().min(2, 'Please provide at least one author name.'),
});

type RenameValues = z.infer<typeof renameSchema>;

interface RenameDocumentModalProps {
  document: LibraryDocument | null;
  onClose: () => void;
  onSave: (documentId: string, title: string, authors: string) => void;
}

export function RenameDocumentModal({
  document,
  onClose,
  onSave,
}: RenameDocumentModalProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RenameValues>({
    resolver: zodResolver(renameSchema),
    defaultValues: { title: '', authors: '' },
  });

  useEffect(() => {
    if (document) {
      reset({
        title: document.title,
        authors: document.authors,
      });
    }
  }, [document, reset]);

  const onSubmit = (values: RenameValues) => {
    if (!document) return;
    onSave(document.id, values.title, values.authors);
    onClose();
  };

  return (
    <Dialog
      open={Boolean(document)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          border: '1px solid #EAE7E1',
          boxShadow: '0 20px 50px rgba(32, 43, 60, 0.16)',
        },
      }}
    >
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
          Rename Document
        </span>
        <IconButton size="small" onClick={onClose} aria-label="Close modal">
          <X className="h-4 w-4 text-[#6B7280]" />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogContent sx={{ px: 3, py: 2.5 }}>
          <div className="space-y-4">
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Paper title"
                  fullWidth
                  size="small"
                  error={Boolean(errors.title)}
                  helperText={errors.title?.message}
                />
              )}
            />
            <Controller
              name="authors"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Authors"
                  fullWidth
                  size="small"
                  error={Boolean(errors.authors)}
                  helperText={errors.authors?.message}
                />
              )}
            />
          </div>
        </DialogContent>

        <DialogActions sx={{ borderTop: '1px solid #EAE7E1', px: 3, py: 2, gap: 1 }}>
          <Button
            type="button"
            variant="outlined"
            onClick={onClose}
            sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
