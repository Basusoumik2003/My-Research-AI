import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  destructive = true,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          border: '1px solid #EAE7E1',
          boxShadow: '0 20px 50px rgba(32, 43, 60, 0.16)',
          p: 0.5,
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1 }}>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            destructive ? 'bg-[#FCEAEA] text-[#C03F3F]' : 'bg-[#FDF0ED] text-[#E97861]'
          }`}
        >
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="font-editorial text-xl font-semibold text-[#202B3C]">{title}</span>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Typography variant="body2" sx={{ color: '#5F6672', lineHeight: 1.6 }}>
          {description}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1.5, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            borderColor: '#EAE7E1',
            color: '#202B3C',
            px: 2.25,
            '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
          }}
        >
          {cancelLabel}
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          sx={{
            bgcolor: destructive ? '#C03F3F' : '#E97861',
            color: '#FFFFFF',
            px: 2.5,
            '&:hover': { bgcolor: destructive ? '#A63232' : '#D5644E' },
          }}
        >
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
