'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  FiBookOpen,
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiAlertCircle,
  FiLogOut,
  FiLogIn,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

const authSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .max(64, 'Password cannot exceed 64 characters'),
});

type AuthFormValues = z.infer<typeof authSchema>;

function getFriendlyError(errorCode: string | null): string | null {
  if (!errorCode) return null;

  switch (errorCode) {
    case 'OAuthSignin':
    case 'OAuthCallbackError':
      return 'Could not complete Google sign-in. Check AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, and your redirect URI (http://localhost:3000/api/auth/callback/google).';
    case 'AccessDenied':
      return 'Access was denied. If your Google OAuth app is in Testing mode, add your email under Test users in Google Cloud Console.';
    case 'Configuration':
      return 'Server configuration error. Verify AUTH_SECRET is set in .env.local and restart your dev server.';
    case 'CredentialsSignin':
      return 'Invalid email or password. Please check your credentials and try again.';
    default:
      return `Authentication error (${errorCode}). Please try again.`;
  }
}

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [formBannerError, setFormBannerError] = useState<string | null>(null);

  const urlErrorMessage = getFriendlyError(searchParams.get('error'));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleGoogleSignIn = async (): Promise<void> => {
    setFormBannerError(null);
    setIsRedirecting(true);
    await signIn('google', { callbackUrl: '/' });
  };

  const handleGoogleSignOut = async (): Promise<void> => {
    setIsRedirecting(true);
    await signOut({ callbackUrl: '/auth' });
  };

const onEmailFormSubmit = async (values: AuthFormValues): Promise<void> => {
    setFormBannerError(null);

    const result = await signIn('credentials', {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (result?.error) {
      setFormBannerError('Invalid email or password. Please check your details and try again.');
      return;
    }

    router.push('/');
    router.refresh();
  };

  return (
    <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white dark:bg-[#171422] border border-slate-200/80 dark:border-white/10 shadow-2xl">
      {/* Left Brand Panel */}
      <div className="lg:col-span-5 bg-gradient-to-br from-[#1B162C] via-[#151123] to-[#0E0C15] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
        <div className="space-y-6">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#7C5CFA] flex items-center justify-center shadow-[0_6px_20px_rgba(124,92,250,0.45)]">
              <FiBookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Book<span className="text-[#8B5CF6]">Hive</span>
            </span>
          </Link>

          <div className="space-y-2.5">
            <h2 className="text-2xl font-extrabold leading-snug">
              Your personal reading sanctuary.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sign in to sync your bookshelf, manage saved reading lists, and hit your annual
              reading goals.
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <FiArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Right Auth Form Panel */}
      <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14131D] dark:text-white">
            {session?.user ? 'You are signed in' : 'Sign in to BookHive'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {session?.user
              ? 'Your Google account is connected to this session.'
              : 'Continue with Google or enter your account details below.'}
          </p>
        </div>

        {(urlErrorMessage || formBannerError) && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium flex items-start gap-2.5">
            <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{formBannerError ?? urlErrorMessage}</span>
          </div>
        )}

        {status === 'loading' ? (
          <div className="p-6 rounded-2xl bg-[#F8F9FC] dark:bg-[#1E1A2B] border border-slate-200/70 dark:border-white/10 text-center text-xs text-slate-500 dark:text-slate-400">
            Checking your session...
          </div>
        ) : session?.user ? (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-[#F8F9FC] dark:bg-[#1E1A2B] border border-slate-200/80 dark:border-white/10 flex items-center gap-3.5">
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt={session.user.name ?? 'Reader avatar'}
                  className="w-12 h-12 rounded-full object-cover border border-white/15 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#7C5CFA] text-white font-bold flex items-center justify-center shrink-0">
                  {(session.user.name ?? 'BH').slice(0, 2).toUpperCase()}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold text-[#14131D] dark:text-white truncate">
                    {session.user.name}
                  </p>
                  <FiCheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {session.user.email}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isRedirecting}
                onClick={() => router.push('/')}
                className="flex-1 py-3 px-4 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <span>Go to Home</span>
                <FiArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={isRedirecting}
                onClick={handleGoogleSignOut}
                className="py-3 px-4 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 disabled:opacity-60 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FiLogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Google OAuth Button */}
            <button
              type="button"
              disabled={isRedirecting || isSubmitting}
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 px-5 rounded-xl bg-white dark:bg-[#1E1A2B] hover:bg-slate-50 dark:hover:bg-white/[0.06] disabled:opacity-60 border border-slate-200 dark:border-white/15 text-sm font-semibold text-[#14131D] dark:text-white flex items-center justify-center gap-3 shadow-sm transition-all cursor-pointer"
            >
              <FcGoogle className="w-5 h-5 shrink-0" />
              <span>{isRedirecting ? 'Redirecting to Google...' : 'Continue with Google'}</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 dark:border-white/10 w-full" />
              <span className="px-3 bg-white dark:bg-[#171422] text-[11px] uppercase tracking-wider text-slate-400">
                or with email
              </span>
              <div className="border-t border-slate-200 dark:border-white/10 w-full" />
            </div>

            {/* Zod + React Hook Form Validated Form */}
            <form onSubmit={handleSubmit(onEmailFormSubmit)} noValidate className="space-y-4">
              {/* Email Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[#14131D] dark:text-slate-200"
                >
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="reader@bookhive.app"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                    className={`w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F8F9FC] dark:bg-[#1E1A2B] border text-sm text-[#14131D] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-slate-200 dark:border-white/15 focus:border-[#7C5CFA]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-rose-500 font-medium flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-[#14131D] dark:text-slate-200"
                >
                  Password
                </label>
                <div className="relative">
                  <FiLock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    aria-invalid={Boolean(errors.password)}
                    {...register('password')}
                    className={`w-full h-11 pl-10 pr-10 rounded-xl bg-[#F8F9FC] dark:bg-[#1E1A2B] border text-sm text-[#14131D] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.password
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-slate-200 dark:border-white/15 focus:border-[#7C5CFA]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? (
                      <FiEyeOff className="w-4 h-4" />
                    ) : (
                      <FiEye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-500 font-medium flex items-center gap-1">
                    <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.password.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isRedirecting}
                className="w-full py-3 rounded-xl bg-[#7C5CFA] hover:bg-[#6D4AE8] disabled:opacity-60 text-white text-sm font-semibold shadow-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <FiLogIn className="w-4 h-4" />
                <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F7FB] dark:bg-[#0E0C15] text-[#14131D] dark:text-white flex items-center justify-center px-4 py-12">
      <Suspense
        fallback={
          <div className="text-xs text-slate-400">Loading authentication page...</div>
        }
      >
        <AuthPageContent />
      </Suspense>
    </main>
  );
}