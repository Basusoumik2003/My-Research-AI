import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import { Plus, Trash2, X } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { RESEARCH_DOMAINS } from '@/constants/researchDomains';
import type { ProjectInput, ProjectStatus, ResearchProject } from '@/types/workspace';

const PROJECT_STATUSES: ProjectStatus[] = ['Planning', 'In Progress', 'Completed'];

const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Project title is required (at least 3 characters).')
    .max(140, 'Keep the title under 140 characters.'),
  description: z
    .string()
    .trim()
    .min(15, 'Please provide a concise description (at least 15 characters).')
    .max(480, 'Description should stay under 480 characters.'),
  researchDomain: z
    .string()
    .trim()
    .min(2, 'Research domain is required.'),
  objectives: z.string().trim().max(800, 'Objectives should stay under 800 characters.'),
  status: z.enum(['Planning', 'In Progress', 'Completed']),
  startDate: z.string().min(1, 'Select a start date.'),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectFormModalProps {
  open: boolean;
  initialProject?: ResearchProject | null;
  onClose: () => void;
  onSave: (input: ProjectInput) => void;
}

export function ProjectFormModal({
  open,
  initialProject,
  onClose,
  onSave,
}: ProjectFormModalProps) {
  const isEditing = Boolean(initialProject);
  const [questions, setQuestions] = useState<string[]>(['']);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [keywordDraft, setKeywordDraft] = useState('');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      description: '',
      researchDomain: '',
      objectives: '',
      status: 'Planning',
      startDate: new Date().toISOString().slice(0, 10),
    },
  });

  useEffect(() => {
    if (!open) return;
    if (initialProject) {
      reset({
        title: initialProject.title,
        description: initialProject.description,
        researchDomain: initialProject.researchDomain,
        objectives: initialProject.objectives,
        status: initialProject.status,
        startDate: initialProject.startDate,
      });
      setQuestions(
        initialProject.researchQuestions.length > 0 ? initialProject.researchQuestions : ['']
      );
      setKeywords(initialProject.keywords);
    } else {
      reset({
        title: '',
        description: '',
        researchDomain: '',
        objectives: '',
        status: 'Planning',
        startDate: new Date().toISOString().slice(0, 10),
      });
      setQuestions(['']);
      setKeywords([]);
    }
    setKeywordDraft('');
  }, [open, initialProject, reset]);

  const handleAddKeyword = () => {
    const cleaned = keywordDraft.trim();
    if (!cleaned) return;
    if (!keywords.some((k) => k.toLowerCase() === cleaned.toLowerCase())) {
      setKeywords((prev) => [...prev, cleaned]);
    }
    setKeywordDraft('');
  };

  const handleRemoveKeyword = (target: string) => {
    setKeywords((prev) => prev.filter((k) => k !== target));
  };

  const handleQuestionChange = (index: number, value: string) => {
    setQuestions((prev) => prev.map((q, idx) => (idx === index ? value : q)));
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [...prev, '']);
  };

  const handleRemoveQuestion = (index: number) => {
    setQuestions((prev) => (prev.length === 1 ? [''] : prev.filter((_, idx) => idx !== index)));
  };

  const onSubmit = (values: ProjectFormValues) => {
    onSave({
      ...values,
      researchQuestions: questions.map((q) => q.trim()).filter(Boolean),
      keywords,
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '18px',
          border: '1px solid #EAE7E1',
          boxShadow: '0 24px 60px rgba(32, 43, 60, 0.16)',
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
          py: 2.25,
        }}
      >
        <div>
          <span className="font-editorial text-2xl font-semibold text-[#202B3C]">
            {isEditing ? 'Edit Research Project' : 'Create New Research Project'}
          </span>
          <p className="mt-0.5 text-xs font-normal text-[#6B7280]">
            Define your study scope, research questions, and organizing keywords.
          </p>
        </div>
        <IconButton onClick={onClose} aria-label="Close modal" size="small">
          <X className="h-4 w-4 text-[#6B7280]" />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogContent sx={{ px: 3, py: 3 }}>
          <div className="space-y-4">
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Project Title"
                  placeholder="e.g. Citation Faithfulness in Clinical Vision-Language Retrieval"
                  fullWidth
                  size="small"
                  required
                  error={Boolean(errors.title)}
                  helperText={errors.title?.message}
                />
              )}
            />

            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Short Description"
                  placeholder="Summarize the scope, context, and expected output of this project."
                  fullWidth
                  multiline
                  minRows={2}
                  maxRows={4}
                  size="small"
                  required
                  error={Boolean(errors.description)}
                  helperText={errors.description?.message}
                />
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Controller
                name="researchDomain"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Research Domain"
                    placeholder="e.g. Biomedical Informatics"
                    fullWidth
                    size="small"
                    required
                    error={Boolean(errors.researchDomain)}
                    helperText={errors.researchDomain?.message}
                    inputProps={{ list: 'research-domain-suggestions' }}
                  />
                )}
              />
              <datalist id="research-domain-suggestions">
                {RESEARCH_DOMAINS.map((domain) => (
                  <option key={domain} value={domain} />
                ))}
              </datalist>

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth size="small" error={Boolean(errors.status)}>
                    <InputLabel id="project-status-label">Project Status</InputLabel>
                    <Select {...field} labelId="project-status-label" label="Project Status">
                      {PROJECT_STATUSES.map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                  </FormControl>
                )}
              />

              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Start Date"
                    type="date"
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    error={Boolean(errors.startDate)}
                    helperText={errors.startDate?.message}
                  />
                )}
              />
            </div>

            <Controller
              name="objectives"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Research Objectives"
                  placeholder="What concrete findings, datasets, or synthesis goals will this project establish?"
                  fullWidth
                  multiline
                  minRows={2}
                  maxRows={4}
                  size="small"
                  error={Boolean(errors.objectives)}
                  helperText={errors.objectives?.message}
                />
              )}
            />

            {/* Research Questions */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#202B3C]">
                  Research Questions
                </label>
                <button
                  type="button"
                  onClick={handleAddQuestion}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E97861] hover:text-[#D5644E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add question</span>
                </button>
              </div>
              <div className="space-y-2">
                {questions.map((question, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <TextField
                      value={question}
                      onChange={(e) => handleQuestionChange(index, e.target.value)}
                      placeholder={`Research question ${index + 1}`}
                      fullWidth
                      size="small"
                    />
                    <IconButton
                      size="small"
                      aria-label={`Remove research question ${index + 1}`}
                      onClick={() => handleRemoveQuestion(index)}
                      sx={{ color: '#6B7280', '&:hover': { color: '#C03F3F' } }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </IconButton>
                  </div>
                ))}
              </div>
            </div>

            {/* Keywords / Tags */}
            <div>
              <label
                htmlFor="project-keyword-input"
                className="mb-2 block text-xs font-semibold text-[#202B3C]"
              >
                Keywords / Tags
              </label>
              <div className="flex gap-2">
                <TextField
                  id="project-keyword-input"
                  value={keywordDraft}
                  onChange={(e) => setKeywordDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddKeyword();
                    }
                  }}
                  placeholder="Type a keyword and press Enter"
                  fullWidth
                  size="small"
                />
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleAddKeyword}
                  sx={{
                    borderColor: '#EAE7E1',
                    color: '#202B3C',
                    px: 2.25,
                    whiteSpace: 'nowrap',
                    '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
                  }}
                >
                  Add
                </Button>
              </div>

              {keywords.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {keywords.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#EAE7E1] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#202B3C]"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveKeyword(tag)}
                        aria-label={`Remove keyword ${tag}`}
                        className="text-[#6B7280] hover:text-[#C03F3F] cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </DialogContent>

        <DialogActions
          sx={{
            borderTop: '1px solid #EAE7E1',
            px: 3,
            py: 2,
            gap: 1.25,
          }}
        >
          <Button
            type="button"
            variant="outlined"
            onClick={onClose}
            sx={{
              borderColor: '#EAE7E1',
              color: '#202B3C',
              px: 2.5,
              '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            sx={{
              bgcolor: '#E97861',
              color: '#FFFFFF',
              px: 3,
              '&:hover': { bgcolor: '#D5644E' },
            }}
          >
            Save Project
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
