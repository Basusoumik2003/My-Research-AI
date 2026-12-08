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
import { Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { useAuth } from '@/context/AuthContext';
import { addInterest, createProfile, getProfile, updateProfile as updateProfileApi } from '@/api/services/user.api';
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
  const { state, updateProfile, updatePreferences } = useWorkspace();
  const { user: authUser } = useAuth();
  const { showToast } = useToast();
  const [profileExists, setProfileExists] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: state.user.fullName,
      email: state.user.email || authUser?.email || '',
      researcherType: state.user.researcherType,
      academicDomain: state.user.academicDomain,
      interestsText: state.user.researchInterests.join(', '),
      bio: state.user.bio,
    },
  });

  useEffect(() => {
    getProfile()
      .then((response) => {
        const profile = (response.data as { data?: any }).data;
        if (!profile) return;
        setProfileExists(true);
        reset({
          fullName: profile.displayName ?? `${profile.firstName ?? ''} ${profile.lastName ?? ''}`.trim(),
          email: authUser?.email ?? '',
          researcherType: ({ STUDENT: 'Student', PHD_SCHOLAR: 'PhD Scholar', PROFESSOR: 'Professor', INDEPENDENT_RESEARCHER: 'Independent Researcher' } as Record<string, ResearcherType>)[profile.researcherType] ?? 'Student',
          academicDomain: profile.academicDomain ?? '',
          interestsText: (profile.interests ?? []).map((item: { name: string }) => item.name).join(', '),
          bio: profile.bio ?? '',
        });
      })
      .catch(() => setProfileExists(false));
  }, [authUser?.email, reset]);

  const onSubmit = async (values: ProfileFormValues) => {
    const [firstName, ...lastNameParts] = values.fullName.trim().split(/\s+/);
    const researcherType = values.researcherType === 'PhD Scholar'
      ? 'PHD_SCHOLAR'
      : values.researcherType === 'Independent Researcher'
        ? 'INDEPENDENT_RESEARCHER'
        : values.researcherType.toUpperCase();
    const profileData = {
      firstName,
      lastName: lastNameParts.join(' ') || firstName,
      displayName: values.fullName.trim(),
      researcherType,
      academicDomain: values.academicDomain.trim(),
      bio: values.bio.trim() || null,
    };

    try {
      if (profileExists) await updateProfileApi(profileData);
      else {
        await createProfile(profileData);
        setProfileExists(true);
      }
      const interests = [...new Set(values.interestsText.split(',').map((item) => item.trim()).filter(Boolean))];
      await Promise.all(interests.map((name) => addInterest(name).catch(() => undefined)));
      updateProfile({ fullName: values.fullName, email: values.email, researcherType: values.researcherType, academicDomain: values.academicDomain, researchInterests: interests, bio: values.bio });
      reset(values);
      showToast('Profile settings saved.');
    } catch {
      showToast('Profile could not be saved. Please ensure the user-service is running.');
    }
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

    </div>
  );
}
