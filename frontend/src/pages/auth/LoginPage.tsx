import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  TextField,
} from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { useAuth } from '@/context/AuthContext';
import { AuthLayout } from '@/layouts/AuthLayout';
import axios from 'axios';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid academic or personal email address.'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long.'),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { state, login, loginWithGoogle } = useWorkspace();
  const { login: authenticate } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: state.user.email || '',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    try { await authenticate(values.email, values.password); login(values.email); showToast('Welcome back to your research workspace.'); navigate('/dashboard'); }
    catch (error) { const message = axios.isAxiosError(error) ? error.response?.data?.error?.message : null; setAuthError(message ?? 'Invalid email or password. Please check your credentials and try again.'); }
  };

  const handleGoogleSignIn = () => {
    setAuthError(null);
    loginWithGoogle();
    showToast('Signed in with Google account.');
    navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Sign in to My Research"
      subtitle="Access your personal research projects, saved manuscripts, and notes."
    >
      {authError && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }}>
          {authError}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email address"
              type="email"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              autoComplete="email"
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
          )}
        />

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
              autoComplete="current-password"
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

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Controller
            name="rememberMe"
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
                label={<span className="text-xs font-medium text-[#4B5563]">Remember me</span>}
              />
            )}
          />

          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-[#E97861] transition-colors hover:text-[#D5644E]"
          >
            Forgot password?
          </Link>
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
          Log In
        </Button>
      </form>

      <Divider sx={{ my: 2.5 }}>
        <span className="text-xs text-[#6B7280]">or continue with</span>
      </Divider>

      <Button
        type="button"
        variant="outlined"
        fullWidth
        onClick={handleGoogleSignIn}
        sx={{
          height: 44,
          borderColor: '#EAE7E1',
          color: '#202B3C',
          bgcolor: '#FFFFFF',
          fontWeight: 600,
          gap: 1.25,
          '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
        }}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.3a7.18 7.18 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.23 6.86 8.88 4.75 12 4.75z"
          />
        </svg>
        <span>Sign in with Google</span>
      </Button>

      <p className="mt-6 text-center text-xs text-[#6B7280]">
        New to My Research?{' '}
        <Link
          to="/register"
          className="font-semibold text-[#202B3C] underline decoration-[#E97861] underline-offset-4 hover:text-[#E97861]"
        >
          Create a personal account
        </Link>
      </p>
    </AuthLayout>
  );
}
