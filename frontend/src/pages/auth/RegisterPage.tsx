import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';
import { verifyEmail } from '@/api/services/auth.api';
import { addInterest, createProfile } from '@/api/services/user.api';
import { AuthLayout } from '@/layouts/AuthLayout';
import type { ResearcherType } from '@/types/workspace';

const RESEARCHER_TYPES: ResearcherType[] = [
  'Student',
  'PhD Scholar',
  'Professor',
  'Independent Researcher',
];

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please enter your full name.'),
    email: z.string().trim().email('Please enter a valid email address.'),
    password: z
      .string()
      .min(12, 'Password must be at least 12 characters long.')
      .regex(/[A-Za-z]/, 'Include at least one letter.')
      .regex(/[0-9]/, 'Include at least one number.'),
    confirmPassword: z.string(),
    researcherType: z.enum([
      'Student',
      'PhD Scholar',
      'Professor',
      'Independent Researcher',
    ]),
    academicDomain: z
      .string()
      .trim()
      .min(2, 'Enter your primary academic domain or research interests.'),
    acceptTerms: z.boolean().refine((val) => val, {
      message: 'You must accept the Terms of Service and Privacy Policy to continue.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { register: registerUser, login: authenticate } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      researcherType: 'PhD Scholar',
      academicDomain: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      const result = await registerUser(values.email, values.password);
      if (result.devVerificationToken) {
        await verifyEmail(result.devVerificationToken);
        await authenticate(values.email, values.password);
        const [firstName, ...lastNameParts] = values.fullName.trim().split(/\s+/);
        await createProfile({
          firstName,
          lastName: lastNameParts.join(' ') || firstName,
          displayName: values.fullName.trim(),
          researcherType: values.researcherType === 'PhD Scholar'
            ? 'PHD_SCHOLAR'
            : values.researcherType === 'Independent Researcher'
              ? 'INDEPENDENT_RESEARCHER'
              : values.researcherType.toUpperCase(),
          academicDomain: values.academicDomain.trim().split(',')[0].trim(),
        });
        const interests = [...new Set(
          values.academicDomain
            .split(',')
            .map((interest) => interest.trim())
            .filter(Boolean)
        )];
        await Promise.all(interests.map((name) => addInterest(name)));
        showToast('Your personal research workspace is ready.');
        navigate('/dashboard');
      } else {
        showToast('Verify your email before signing in.', 'info');
        navigate('/login');
      }
    } catch { showToast('Unable to create your account. Please check the details and try again.'); }
  };

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Set up a private personal workspace for your research projects and papers."
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Full name"
              placeholder="e.g. Soumik Basu"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              autoComplete="name"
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
              type="email"
              placeholder="name@domain.edu"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              autoComplete="email"
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
          )}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Password"
                type={showPassword ? 'text' : 'password'}
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                autoComplete="new-password"
                error={Boolean(errors.password)}
                helperText={errors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-[#6B7280]" />
                        ) : (
                          <Eye className="h-4 w-4 text-[#6B7280]" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Confirm password"
                type={showPassword ? 'text' : 'password'}
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                autoComplete="new-password"
                error={Boolean(errors.confirmPassword)}
                helperText={errors.confirmPassword?.message}
              />
            )}
          />
        </div>

        <Controller
          name="researcherType"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth size="small" error={Boolean(errors.researcherType)}>
              <InputLabel id="researcher-type-label">Researcher type</InputLabel>
              <Select {...field} labelId="researcher-type-label" label="Researcher type">
                {RESEARCHER_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
              {errors.researcherType && (
                <FormHelperText>{errors.researcherType.message}</FormHelperText>
              )}
            </FormControl>
          )}
        />

        <Controller
          name="academicDomain"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Academic domain / research interests"
              placeholder="e.g. Biomedical Informatics, Clinical NLP, Retrieval Systems"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              error={Boolean(errors.academicDomain)}
              helperText={
                errors.academicDomain?.message ||
                'Separate multiple research interests with commas.'
              }
            />
          )}
        />

        <div>
          <Controller
            name="acceptTerms"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value}
                    onChange={(_, checked) => field.onChange(checked)}
                    size="small"
                    sx={{ color: '#9CA3AF', '&.Mui-checked': { color: '#E97861' } }}
                  />
                }
                label={
                  <span className="text-xs text-[#4B5563]">
                    I agree to the{' '}
                    <Link to="/legal/terms" className="font-semibold text-[#202B3C] underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/legal/privacy" className="font-semibold text-[#202B3C] underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                }
              />
            )}
          />
          {errors.acceptTerms && (
            <p className="mt-0.5 text-xs text-[#C03F3F]">{errors.acceptTerms.message}</p>
          )}
        </div>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={isSubmitting}
          sx={{
            height: 44,
            bgcolor: '#E97861',
            fontWeight: 600,
            '&:hover': { bgcolor: '#D5644E' },
          }}
        >
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[#6B7280]">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#202B3C] underline decoration-[#E97861] underline-offset-4 hover:text-[#E97861]"
        >
          Sign in instead
        </Link>
      </p>
    </AuthLayout>
  );
}
