import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  KeyRound,
  Sun,
  Moon,
  Compass,
  Briefcase,
  Users
} from 'lucide-react';
import { AuthUser } from '../types';
import { loginUser, signupUser, resetUserPassword } from '../services/auth';

interface AuthScreenProps {
  onLoginSuccess: (user: AuthUser) => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

type AuthMode = 'login' | 'signup' | 'forgot';

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLoginSuccess,
  isDarkMode = false,
  onToggleDarkMode
}) => {
  const [mode, setMode] = useState<AuthMode>('login');

  // Form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Reset errors when mode changes
  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  // Demo account quick fill
  const handleFillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage(null);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await loginUser(email, password);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please try again.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await signupUser(name, email, password, confirmPassword);
      if (res.success && res.user) {
        setSuccessMessage('Account created successfully! Welcome to AscentAI.');
        setTimeout(() => {
          onLoginSuccess(res.user!);
        }, 400);
      } else {
        setErrorMessage(res.error || 'Could not complete registration. Please check your entries.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred during registration.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await resetUserPassword(email, newPassword);
      if (res.success) {
        setSuccessMessage('Password reset successfully! You can now log in with your new password.');
        setPassword(newPassword);
        setTimeout(() => {
          switchMode('login');
        }, 1500);
      } else {
        setErrorMessage(res.error || 'Could not reset password. Please check the email entered.');
      }
    } catch {
      setErrorMessage('Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#1a1a1c] flex flex-col justify-between selection:bg-[#5c4ad1] selection:text-white transition-colors">
      {/* Top Header Bar */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-[rgba(26,26,28,0.06)] bg-white/70 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-[#1a1a1c]">
            AscentAI<span className="text-[#5c4ad1]">.</span>
          </span>
          <span className="hidden sm:inline-block font-mono-tag text-[10px] text-[#66666e] px-2 py-0.5 rounded-full bg-black/[0.04]">
            Student Career Guidance Network
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {onToggleDarkMode && (
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2 rounded-full border border-black/[0.08] bg-white hover:bg-black/[0.03] text-[#1a1a1c] transition-all shadow-2xs"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#1a1a1c]" />
              )}
            </button>
          )}

          <span className="font-mono-tag text-[10px] text-[#5c4ad1] font-bold px-2 py-1 rounded-md bg-[#5c4ad1]/10 border border-[#5c4ad1]/20">
            PROTOTYPE AUTH
          </span>
        </div>
      </header>

      {/* Main Auth Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Brand Header Inside Card */}
          <div className="p-6 sm:p-8 pb-5 text-center border-b border-[rgba(26,26,28,0.06)] bg-[#fcfbf9]">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#5c4ad1]/10 text-[#5c4ad1] mb-3 shadow-xs">
              <Compass className="w-6 h-6" />
            </div>
            
            <h1 className="font-serif text-3xl font-bold text-[#1a1a1c] tracking-tight">
              AscentAI
            </h1>
            
            {/* Tagline required by user */}
            <p className="font-serif italic text-sm text-[#5c4ad1] mt-1 font-medium">
              &ldquo;Know Where You Stand. Know What Comes Next.&rdquo;
            </p>

            <p className="text-xs text-[#66666e] mt-2 max-w-xs mx-auto leading-relaxed">
              {mode === 'login' && 'Sign in to access your personalized career roadmap, readiness scores, and alumni mentors.'}
              {mode === 'signup' && 'Create your student account to benchmark career readiness and bridge your skill gaps.'}
              {mode === 'forgot' && 'Reset your password to regain access to your career milestones and study streaks.'}
            </p>
          </div>

          {/* Prototype System Notice (Requirement 6) */}
          <div className="px-6 py-2.5 bg-amber-50/70 border-b border-amber-200/60 flex items-center justify-between text-[11px] text-amber-900">
            <div className="flex items-center space-x-1.5 min-w-0">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="truncate">
                <strong>Prototype Auth:</strong> Client-side simulated session (SHA-256 hashed).
              </span>
            </div>
          </div>

          {/* Form Area */}
          <div className="p-6 sm:p-8 pt-6 space-y-5">
            {/* Error Message Display */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-900 text-xs flex items-start space-x-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{errorMessage}</span>
              </div>
            )}

            {/* Success Message Display */}
            {successMessage && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 text-xs flex items-start space-x-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{successMessage}</span>
              </div>
            )}

            {/* ======================================================== */}
            {/* LOGIN FORM (Requirement 1)                              */}
            {/* ======================================================== */}
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1] focus:ring-1 focus:ring-[#5c4ad1] transition-all"
                    />
                  </div>
                </div>

                {/* Password Field with Show/Hide (Requirement 1) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-[#1a1a1c]">
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-[11px] font-medium text-[#5c4ad1] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-10 py-2.5 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1] focus:ring-1 focus:ring-[#5c4ad1] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8e8e96] hover:text-[#1a1a1c] transition-colors p-1"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Login Button with Loading State (Requirement 1 & 9) */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-solid-editorial py-2.5 rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center space-x-2 transition-all disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    <>
                      <span>Sign In to Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                {/* Quick Auto-fill Demo Accounts */}
                <div className="pt-2 border-t border-[rgba(26,26,28,0.06)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-tag text-[10px] text-[#66666e] uppercase tracking-wider font-semibold">
                      One-Click Demo Access
                    </span>
                    <Sparkles className="w-3 h-3 text-amber-500" />
                  </div>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleFillDemo('vedanshi.rathod.aiml@gmail.com', 'Password123!')}
                      className="w-full text-left p-2 rounded-lg bg-[#f8f7f4] hover:bg-[#eceae4] border border-[rgba(26,26,28,0.08)] text-[11px] text-[#1a1a1c] transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <strong className="block font-medium text-[#1a1a1c]">Demo: Vedanshi Rathod</strong>
                        <span className="text-[10px] text-[#66666e]">vedanshi.rathod.aiml@gmail.com</span>
                      </div>
                      <span className="text-[10px] text-[#5c4ad1] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        Fill credentials →
                      </span>
                    </button>
                  </div>
                </div>

                {/* Create Account Link (Requirement 1) */}
                <div className="text-center pt-2">
                  <p className="text-xs text-[#66666e]">
                    Don&apos;t have an account yet?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-semibold text-[#5c4ad1] hover:underline cursor-pointer"
                    >
                      Create Account
                    </button>
                  </p>
                </div>
              </form>
            )}

            {/* ======================================================== */}
            {/* SIGN UP FORM (Requirement 2)                             */}
            {/* ======================================================== */}
            {mode === 'signup' && (
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Vedanshi Rathod"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1]"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    University or Personal Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Create Password <span className="text-rose-500">*</span> (min 6 characters)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-10 py-2 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8e8e96] hover:text-[#1a1a1c] p-1"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Confirm Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-10 py-2 text-xs text-[#1a1a1c] placeholder:text-[#a0a0a8] focus:outline-none focus:border-[#5c4ad1]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8e8e96] hover:text-[#1a1a1c] p-1"
                      title={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Signup */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-solid-editorial py-2.5 rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center space-x-2 transition-all disabled:opacity-60 cursor-pointer mt-2"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Creating Account...</span>
                    </div>
                  ) : (
                    <>
                      <span>Complete Registration</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                {/* Back to Login */}
                <div className="text-center pt-2">
                  <p className="text-xs text-[#66666e]">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-semibold text-[#5c4ad1] hover:underline cursor-pointer"
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              </form>
            )}

            {/* ======================================================== */}
            {/* FORGOT PASSWORD FORM (Requirement 1 & 9)                */}
            {/* ======================================================== */}
            {mode === 'forgot' && (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl text-xs text-indigo-950 flex items-start space-x-2">
                  <KeyRound className="w-4 h-4 text-[#5c4ad1] shrink-0 mt-0.5" />
                  <span>
                    Enter the email registered with your account and specify your new password below.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1.5">
                    Your Registered Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1.5">
                    New Password <span className="text-rose-500">*</span> (min 6 characters)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8e8e96] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      placeholder="Enter your new password"
                      required
                      className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-xl pl-9 pr-10 py-2.5 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8e8e96] hover:text-[#1a1a1c] p-1"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-solid-editorial py-2.5 rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center space-x-2 transition-all disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Updating Password...</span>
                    </div>
                  ) : (
                    <span>Update Password &amp; Proceed</span>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="text-xs font-semibold text-[#66666e] hover:text-[#1a1a1c] cursor-pointer"
                  >
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Feature Pillars Footer */}
      <footer className="py-6 px-4 border-t border-[rgba(26,26,28,0.06)] bg-white/40">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-around gap-4 text-center">
          <div className="flex items-center space-x-2 text-xs text-[#66666e]">
            <Compass className="w-4 h-4 text-[#5c4ad1]" />
            <span>AI Milestone Roadmaps</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#66666e]">
            <Briefcase className="w-4 h-4 text-[#5c4ad1]" />
            <span>Internship Matching &amp; Prep</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#66666e]">
            <Users className="w-4 h-4 text-[#5c4ad1]" />
            <span>Verified Alumni Mentor Network</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
