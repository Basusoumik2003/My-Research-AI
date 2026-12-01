import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, TextField } from '@mui/material';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { useToast } from '@/context/ToastContext';
import { AuthLayout } from '@/layouts/AuthLayout';

const forgotSchema = z.object({
  email: z.string().trim().email('Please enter the email address associated with your account.'),
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export function ForgotPasswordPage() {
  const { showToast } = useToast();
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotFormValues) => {
    setSubmittedEmail(values.email);
    showToast('Password reset instructions sent.', 'info');
  };

  return (
    <AuthLayout
      title={submittedEmail ? 'Check your inbox' : 'Reset your password'}
      subtitle={
        submittedEmail
          ? 'We have simulated sending a password reset link to your email address.'
          : 'Enter the email address linked to your personal research account and we will send reset instructions.'
      }
    >
      {submittedEmail ? (
        <div className="space-y-5">
          <div className="rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D5B]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#202B3C]">Reset link prepared</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6672]">
                  Instructions were sent to{' '}
                  <span className="font-semibold text-[#202B3C]">{submittedEmail}</span>. If you do
                  not see the message within a few minutes, check your spam folder or try another
                  address.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              component={Link}
              to="/login"
              variant="contained"
              fullWidth
              sx={{
                height: 42,
                bgcolor: '#E97861',
                fontWeight: 600,
                '&:hover': { bgcolor: '#D5644E' },
              }}
            >
              Return to Sign In
            </Button>
            <Button
              type="button"
              variant="outlined"
              fullWidth
              onClick={() => setSubmittedEmail(null)}
              sx={{
                height: 42,
                borderColor: '#EAE7E1',
                color: '#202B3C',
                '&:hover': { borderColor: '#CFC9BE', bgcolor: '#FAF9F6' },
              }}
            >
              Try another email
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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
                autoComplete="email"
                error={Boolean(errors.email)}
                helperText={errors.email?.message}
              />
            )}
          />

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
            Send Reset Instructions
          </Button>

          <div className="pt-2 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] transition-colors hover:text-[#202B3C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
