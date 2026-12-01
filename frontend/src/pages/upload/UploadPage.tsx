import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Button,
  FormControl,
  IconButton,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  TextField,
  Tooltip,
} from '@mui/material';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  Plus,
  RefreshCw,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { DocumentStatusLabel } from '@/components/common/StatusIndicator';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { DocumentProcessingStatus } from '@/types/workspace';
import { formatFileSize, generateId } from '@/utils/formatters';

interface QueuedUploadItem {
  queueId: string;
  file: File;
  title: string;
  progress: number;
  phase: 'queued' | 'uploading' | 'processing' | 'done' | 'failed';
  status: DocumentProcessingStatus;
  savedDocumentId?: string;
}

const PROCESSING_STAGES: DocumentProcessingStatus[] = [
  'Uploaded',
  'Extracting text',
  'Extracting metadata',
  'Processing completed',
];

function filenameToTitle(fileName: string): string {
  return fileName
    .replace(/\.(pdf|docx)$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function UploadPage() {
  const { state, addUploadedDocument, updateDocumentStatus } = useWorkspace();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const initialProjectId = searchParams.get('projectId') ?? '';
  const [selectedProjectId, setSelectedProjectId] = useState(
    state.projects.some((p) => p.id === initialProjectId) ? initialProjectId : ''
  );
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [queue, setQueue] = useState<QueuedUploadItem[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const scheduleTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleFilesAdded = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setValidationError(null);

    const validFiles: File[] = [];
    const rejectedNames: string[] = [];

    Array.from(fileList).forEach((file) => {
      const lower = file.name.toLowerCase();
      const isPdf = file.type === 'application/pdf' || lower.endsWith('.pdf');
      if (isPdf) {
        validFiles.push(file);
      } else {
        rejectedNames.push(file.name);
      }
    });

    if (rejectedNames.length > 0) {
      setValidationError(
        `Only PDF files are supported for upload right now. Skipped: ${rejectedNames.join(', ')}.`
      );
    }

    if (validFiles.length > 0) {
      const nextItems: QueuedUploadItem[] = validFiles.map((file) => ({
        queueId: generateId('up'),
        file,
        title: filenameToTitle(file.name) || file.name,
        progress: 0,
        phase: 'queued',
        status: 'Uploaded',
      }));
      setQueue((prev) => [...nextItems, ...prev]);
    }
  };

  const handleRemoveQueued = (queueId: string) => {
    setQueue((prev) => prev.filter((item) => item.queueId !== queueId));
  };

  const handleAddTag = () => {
    const cleaned = tagDraft.trim();
    if (!cleaned) return;
    if (!tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setTags((prev) => [...prev, cleaned]);
    }
    setTagDraft('');
  };

  const runSimulatedPipeline = (item: QueuedUploadItem, delayOffsetMs: number) => {
    // Stage 0: Uploading progress simulation
    scheduleTimer(() => {
      setQueue((prev) =>
        prev.map((q) =>
          q.queueId === item.queueId
            ? { ...q, phase: 'uploading', progress: 35 }
            : q
        )
      );
    }, delayOffsetMs + 150);

    scheduleTimer(() => {
      setQueue((prev) =>
        prev.map((q) =>
          q.queueId === item.queueId ? { ...q, progress: 78 } : q
        )
      );
    }, delayOffsetMs + 480);

    // Stage 1: Uploaded -> persist metadata to My Library
    scheduleTimer(() => {
      const created = addUploadedDocument({
        file: item.file,
        title: item.title,
        authors: state.user.fullName,
        publicationYear: new Date().getFullYear(),
        projectId: selectedProjectId || undefined,
        tags,
        description: description.trim() || undefined,
        processingStatus: 'Uploaded',
      });

      setQueue((prev) =>
        prev.map((q) =>
          q.queueId === item.queueId
            ? {
                ...q,
                progress: 100,
                phase: 'processing',
                status: 'Uploaded',
                savedDocumentId: created.id,
              }
            : q
        )
      );

      // Stage 2: Extracting text
      scheduleTimer(() => {
        updateDocumentStatus(created.id, 'Extracting text');
        setQueue((prev) =>
          prev.map((q) =>
            q.queueId === item.queueId ? { ...q, status: 'Extracting text' } : q
          )
        );
      }, 650);

      // Stage 3: Extracting metadata
      scheduleTimer(() => {
        updateDocumentStatus(created.id, 'Extracting metadata');
        setQueue((prev) =>
          prev.map((q) =>
            q.queueId === item.queueId ? { ...q, status: 'Extracting metadata' } : q
          )
        );
      }, 1450);

      // Stage 4: Processing completed (or Failed if filename explicitly contains "fail" or "corrupt")
      const shouldSimulateFail = /fail|corrupt/i.test(item.file.name);
      scheduleTimer(() => {
        const finalStatus: DocumentProcessingStatus = shouldSimulateFail
          ? 'Failed'
          : 'Processing completed';

        updateDocumentStatus(created.id, finalStatus);
        setQueue((prev) =>
          prev.map((q) =>
            q.queueId === item.queueId
              ? {
                  ...q,
                  phase: shouldSimulateFail ? 'failed' : 'done',
                  status: finalStatus,
                }
              : q
          )
        );

        if (shouldSimulateFail) {
          showToast(`Simulated extraction failed for "${item.title}".`, 'warning');
        } else {
          showToast(`"${item.title}" added to My Library.`);
        }
      }, 2250);
    }, delayOffsetMs + 850);
  };

  const handleStartUpload = () => {
    const pendingItems = queue.filter((item) => item.phase === 'queued');
    if (pendingItems.length === 0) return;

    pendingItems.forEach((item, index) => {
      runSimulatedPipeline(item, index * 320);
    });
  };

  const handleRetryFailed = (item: QueuedUploadItem) => {
    if (!item.savedDocumentId) return;
    const docId = item.savedDocumentId;

    setQueue((prev) =>
      prev.map((q) =>
        q.queueId === item.queueId
          ? { ...q, phase: 'processing', status: 'Extracting text' }
          : q
      )
    );
    updateDocumentStatus(docId, 'Extracting text');

    scheduleTimer(() => {
      updateDocumentStatus(docId, 'Extracting metadata');
      setQueue((prev) =>
        prev.map((q) =>
          q.queueId === item.queueId ? { ...q, status: 'Extracting metadata' } : q
        )
      );
    }, 700);

    scheduleTimer(() => {
      updateDocumentStatus(docId, 'Processing completed');
      setQueue((prev) =>
        prev.map((q) =>
          q.queueId === item.queueId
            ? { ...q, phase: 'done', status: 'Processing completed' }
            : q
        )
      );
      showToast(`"${item.title}" completed simulated processing.`);
    }, 1500);
  };

  const queuedCount = queue.filter((item) => item.phase === 'queued').length;
  const completedCount = queue.filter((item) => item.phase === 'done').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#202B3C]">
            Upload Documents
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Add one or more PDF manuscripts to your personal library and optionally link them to a
            research project.
          </p>
        </div>

        <Button
          component={Link}
          to="/library"
          variant="outlined"
          endIcon={<ArrowRight className="h-4 w-4" />}
          sx={{
            borderColor: '#EAE7E1',
            bgcolor: '#FFFFFF',
            color: '#202B3C',
            height: 40,
            whiteSpace: 'nowrap',
            '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
          }}
        >
          Go to My Library
        </Button>
      </div>

      {/* Phase 1 Simulation Clarity Banner */}
      <div className="flex items-start gap-3 rounded-[14px] border border-[#EAE7E1] bg-white px-4 py-3.5 text-xs text-[#5F6672]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3F668F]" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold text-[#202B3C]">Phase 1 upload simulation:</span>{' '}
          Document extraction stages are simulated locally in your browser. Uploaded paper metadata
          is saved to My Library across page refreshes, while PDF files stay in temporary browser
          memory for instant preview during this session.
        </p>
      </div>

      {validationError && (
        <Alert
          severity="warning"
          onClose={() => setValidationError(null)}
          sx={{ borderRadius: '12px' }}
        >
          {validationError}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Dropzone + File Queue */}
        <div className="space-y-5 lg:col-span-7">
          {/* Drag and Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFilesAdded(e.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed px-6 py-12 text-center transition-colors ${
              isDragging
                ? 'border-[#E97861] bg-[#FDF0ED]/60'
                : 'border-[#D8D2C8] bg-white hover:border-[#C5BEB2]'
            }`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861]">
              <UploadCloud className="h-6 w-6" aria-hidden="true" />
            </span>

            <h3 className="font-editorial mt-4 text-xl font-semibold text-[#202B3C]">
              Drop your PDF papers here
            </h3>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#6B7280]">
              Supports multiple PDF files at once. Select manuscripts from your computer to queue
              them for your personal library.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              onChange={(e) => {
                handleFilesAdded(e.target.files);
                e.target.value = '';
              }}
              className="hidden"
            />

            <div className="mt-5">
              <Button
                type="button"
                variant="contained"
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  bgcolor: '#E97861',
                  px: 3,
                  height: 40,
                  '&:hover': { bgcolor: '#D5644E' },
                }}
              >
                Browse Files
              </Button>
            </div>
          </div>

          {/* Upload Queue & Processing Status */}
          {queue.length > 0 && (
            <section className="overflow-hidden rounded-[16px] border border-[#EAE7E1] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE7E1] px-5 py-3.5">
                <p className="text-sm font-semibold text-[#202B3C] tabular-nums">
                  Selected Files ({queue.length})
                </p>
                {queuedCount > 0 && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleStartUpload}
                    sx={{
                      bgcolor: '#E97861',
                      px: 2.25,
                      '&:hover': { bgcolor: '#D5644E' },
                    }}
                  >
                    Upload {queuedCount} {queuedCount === 1 ? 'File' : 'Files'}
                  </Button>
                )}
              </div>

              <ul className="divide-y divide-[#F0EDE7]">
                {queue.map((item) => {
                  const activeStageIdx = PROCESSING_STAGES.indexOf(item.status);
                  return (
                    <li key={item.queueId} className="px-5 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861]">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#202B3C]">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
                              {item.file.name} · {formatFileSize(item.file.size)}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          {item.phase === 'queued' && (
                            <Tooltip title="Remove file">
                              <IconButton
                                size="small"
                                aria-label={`Remove ${item.file.name}`}
                                onClick={() => handleRemoveQueued(item.queueId)}
                                sx={{ color: '#6B7280', '&:hover': { color: '#C03F3F' } }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </IconButton>
                            </Tooltip>
                          )}
                          {item.phase === 'failed' && (
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleRetryFailed(item)}
                              startIcon={<RefreshCw className="h-3.5 w-3.5" />}
                              sx={{ borderColor: '#EAE7E1', color: '#202B3C', fontSize: '0.75rem' }}
                            >
                              Retry
                            </Button>
                          )}
                          {(item.phase === 'processing' ||
                            item.phase === 'done' ||
                            item.phase === 'failed') && (
                            <DocumentStatusLabel status={item.status} />
                          )}
                        </div>
                      </div>

                      {/* Upload Progress Bar */}
                      {(item.phase === 'uploading' || item.phase === 'processing') && (
                        <div className="mt-3">
                          <LinearProgress
                            variant={item.phase === 'uploading' ? 'determinate' : 'indeterminate'}
                            value={item.progress}
                            sx={{
                              height: 6,
                              borderRadius: 99,
                              bgcolor: '#F0EDE7',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: '#E97861',
                                borderRadius: 99,
                              },
                            }}
                          />
                        </div>
                      )}

                      {/* 4-Stage Processing Pipeline Indicator */}
                      {item.phase !== 'queued' && (
                        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {PROCESSING_STAGES.map((stage, idx) => {
                            const reached =
                              item.phase === 'done' ||
                              (activeStageIdx >= idx && item.phase !== 'failed');
                            return (
                              <div
                                key={stage}
                                className={`rounded-[8px] border px-2.5 py-1.5 text-[11px] font-medium ${
                                  reached
                                    ? 'border-[#2E7D5B]/25 bg-[#E8F4ED]/60 text-[#2E7D5B]'
                                    : 'border-[#EAE7E1] bg-[#FAF9F6] text-[#6B7280]'
                                }`}
                              >
                                {idx + 1}. {stage}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Upload Confirmation Summary */}
          {completedCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#2E7D5B]/25 bg-[#E8F4ED]/55 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E7D5B]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#202B3C] tabular-nums">
                    {completedCount} {completedCount === 1 ? 'document' : 'documents'} saved to My
                    Library
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    Your uploaded manuscripts are now searchable and ready to organize.
                  </p>
                </div>
              </div>
              <Button
                component={Link}
                to="/library"
                size="small"
                variant="contained"
                sx={{ bgcolor: '#202B3C', '&:hover': { bgcolor: '#33445E' } }}
              >
                View in My Library
              </Button>
            </div>
          )}
        </div>

        {/* Right: Metadata & Project Assignment Panel */}
        <aside className="rounded-[16px] border border-[#EAE7E1] bg-white p-6 lg:col-span-5 lg:self-start">
          <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
            Document Details
          </h3>
          <p className="mt-1 text-xs text-[#6B7280]">
            Optional metadata applied to files in your current upload batch.
          </p>

          <div className="mt-5 space-y-4">
            <FormControl fullWidth size="small">
              <InputLabel id="upload-project-label">Assign to research project (optional)</InputLabel>
              <Select
                labelId="upload-project-label"
                label="Assign to research project (optional)"
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
              >
                <MenuItem value="">
                  <em>Keep in My Library only</em>
                </MenuItem>
                {state.projects.map((project) => (
                  <MenuItem key={project.id} value={project.id}>
                    {project.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <div>
              <label
                htmlFor="upload-tag-input"
                className="mb-1.5 block text-xs font-semibold text-[#202B3C]"
              >
                Optional tags
              </label>
              <div className="flex gap-2">
                <TextField
                  id="upload-tag-input"
                  size="small"
                  fullWidth
                  value={tagDraft}
                  onChange={(e) => setTagDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="e.g. Literature Review, Benchmark"
                />
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleAddTag}
                  startIcon={<Plus className="h-3.5 w-3.5" />}
                  sx={{
                    borderColor: '#EAE7E1',
                    color: '#202B3C',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Add
                </Button>
              </div>

              {tags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#EAE7E1] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#202B3C]"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                        aria-label={`Remove tag ${tag}`}
                        className="text-[#6B7280] hover:text-[#C03F3F] cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <TextField
              label="Short description (optional)"
              placeholder="Add context about why this paper matters for your study..."
              multiline
              minRows={3}
              fullWidth
              size="small"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
