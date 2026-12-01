import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import type { DocumentProcessingStatus, ProjectStatus } from '@/types/workspace';

export function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  const config: Record<
    ProjectStatus,
    { textColor: string; icon: typeof CheckCircle2 }
  > = {
    Planning: {
      textColor: 'text-[#3F668F]',
      icon: Clock,
    },
    'In Progress': {
      textColor: 'text-[#C85A43]',
      icon: Sparkles,
    },
    Completed: {
      textColor: 'text-[#2E7D5B]',
      icon: CheckCircle2,
    },
  };

  const { textColor, icon: Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${textColor}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function DocumentStatusLabel({ status }: { status: DocumentProcessingStatus }) {
  const isSpinning =
    status === 'Extracting text' || status === 'Extracting metadata';

  const config: Record<
    DocumentProcessingStatus,
    { textColor: string; icon: typeof CheckCircle2 }
  > = {
    Uploaded: {
      textColor: 'text-[#3F668F]',
      icon: UploadCloud,
    },
    'Extracting text': {
      textColor: 'text-[#B06A14]',
      icon: Loader2,
    },
    'Extracting metadata': {
      textColor: 'text-[#B06A14]',
      icon: Loader2,
    },
    'Processing completed': {
      textColor: 'text-[#2E7D5B]',
      icon: CheckCircle2,
    },
    Failed: {
      textColor: 'text-[#C03F3F]',
      icon: AlertCircle,
    },
  };

  const { textColor, icon: Icon } = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${textColor}`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${isSpinning ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  );
}
