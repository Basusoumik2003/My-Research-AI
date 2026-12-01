import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material';
import { RotateCcw, Save } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { ResearcherType } from '@/types/workspace';

const RESEARCHER_TYPES: ResearcherType[] = [
  'Student',
  'PhD Scholar',
  'Professor',
  'Independent Researcher',
];

const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.'),
  email: z.string().trim().email('Enter a valid email address.'),
  researcherType: z.enum([
    'Student',
    'PhD Scholar',
    'Professor',
    'Independent Researcher',
  ]),
  academicDomain: z.string().trim().min(2, 'Primary academic domain is required.'),
  interestsText: z.string().trim(),
  bio: z.string().trim().max(400, 'Bio must stay under 400 characters.'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function SettingsPage() {
  const { state, updateProfile, updatePreferences, resetDemoData } = useWorkspace();
  const { showToast } = useToast();
  const [resetOpen, setResetOpen] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: state.user.fullName,
      email: state.user.email,
      researcherType: state.user.researcherType,
      academicDomain: state.user.academicDomain,
      interestsText: state.user.researchInterests.join(', '),
      bio: state.user.bio,
    },
  });

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile({
      fullName: values.fullName,
      email: values.email,
      researcherType: values.researcherType,
      academicDomain: values.academicDomain,
      researchInterests: values.interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      bio: values.bio,
    });
    reset(values);
    showToast('Profile settings saved.');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#202B3C]">Settings</h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          Manage your personal researcher profile and workspace display preferences.
        </p>
      </div>

      {/* Personal Profile Form */}
      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
          Researcher Profile
        </h3>
        <p className="mt-1 text-xs text-[#6B7280]">
          Used to personalize your dashboard greeting and default author attribution.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Full name"
                  size="small"
                  fullWidth
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName?.message}
                />
              )}
            />

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email address"
                  size="small"
                  fullWidth
                  error={Boolean(errors.email)}
                  helperText={errors.email?.message}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Controller
              name="researcherType"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small">
                  <InputLabel id="settings-role-label">Researcher type</InputLabel>
                  <Select {...field} labelId="settings-role-label" label="Researcher type">
                    {RESEARCHER_TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />

            <Controller
              name="academicDomain"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Primary academic domain"
                  size="small"
                  fullWidth
                  error={Boolean(errors.academicDomain)}
                  helperText={errors.academicDomain?.message}
                />
              )}
            />
          </div>

          <Controller
            name="interestsText"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Research interests"
                size="small"
                fullWidth
                helperText="Comma-separated list of focus areas."
              />
            )}
          />

          <Controller
            name="bio"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Short research bio"
                multiline
                minRows={3}
                size="small"
                fullWidth
                error={Boolean(errors.bio)}
                helperText={errors.bio?.message}
              />
            )}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="contained"
              disabled={!isDirty}
              startIcon={<Save className="h-4 w-4" />}
              sx={{
                bgcolor: '#E97861',
                px: 2.5,
                '&:hover': { bgcolor: '#D5644E' },
              }}
            >
              Save Profile
            </Button>
          </div>
        </form>
      </section>

      {/* Workspace Preferences */}
      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
          Workspace Preferences
        </h3>
        <p className="mt-1 text-xs text-[#6B7280]">
          Saved locally in your browser so your layout stays consistent across visits.
        </p>

        <div className="mt-4 divide-y divide-[#F0EDE7]">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-sm font-medium text-[#202B3C]">Document processing alerts</p>
              <p className="text-xs text-[#6B7280]">
                Show notifications when uploaded papers finish simulated processing.
              </p>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={state.preferences.processingAlertsEnabled}
                  onChange={(_, checked) => {
                    updatePreferences({ processingAlertsEnabled: checked });
                    showToast('Preference updated.', 'info');
                  }}
                />
              }
              label=""
              sx={{ m: 0 }}
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-sm font-medium text-[#202B3C]">Weekly reading summary</p>
              <p className="text-xs text-[#6B7280]">
                Keep a personal reminder preference for weekly project summaries.
              </p>
            </div>
            <FormControlLabel
              control={
                <Switch
                  checked={state.preferences.emailDigestEnabled}
                  onChange={(_, checked) => {
                    updatePreferences({ emailDigestEnabled: checked });
                    showToast('Preference updated.', 'info');
                  }}
                />
              }
              label=""
              sx={{ m: 0 }}
            />
          </div>
        </div>
      </section>

      {/* Local Prototype Reset */}
      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-editorial text-lg font-semibold text-[#202B3C]">
              Reset Local Workspace Data
            </h3>
            <p className="mt-1 text-xs text-[#6B7280]">
              Restore the initial sample research projects, papers, and activity history stored in
              localStorage.
            </p>
          </div>
          <Button
            variant="outlined"
            onClick={() => setResetOpen(true)}
            startIcon={<RotateCcw className="h-4 w-4" />}
            sx={{
              borderColor: '#EAE7E1',
              color: '#C03F3F',
              whiteSpace: 'nowrap',
              '&:hover': { borderColor: '#C03F3F', bgcolor: '#FCEAEA' },
            }}
          >
            Reset Sample Data
          </Button>
        </div>
      </section>

      <ConfirmDialog
        open={resetOpen}
        title="Reset workspace to sample data?"
        description="This will replace your locally saved projects, uploaded document entries, and notes with the original sample research workspace."
        confirmLabel="Reset Data"
        onConfirm={() => {
          resetDemoData();
          showToast('Sample research workspace restored.', 'info');
        }}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}
