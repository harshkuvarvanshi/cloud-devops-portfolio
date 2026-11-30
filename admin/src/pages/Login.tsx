import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { TerminalCard } from '../components/terminal/TerminalCard';
import { 
  ShieldCheck, 
  Layers, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Info
} from 'lucide-react';

export const Login: React.FC<{ onLoginSuccess?: () => void }> = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password, rememberMe);
      if (result.success) {
        if (onLoginSuccess) onLoginSuccess();
      } else {
        setError(result.message || 'Invalid credentials');
      }
    } catch (err: any) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col justify-center relative overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      {/* Background ambient glowing orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Brand, Tagline, & Terminal */}
        <div className="lg:col-span-6 space-y-8">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Layers className="text-slate-950" size={24} />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-white flex items-center">
                DevOps<span className="text-emerald-400">Admin</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400 block -mt-1">
                Portfolio Management
              </span>
            </div>
          </div>

          {/* Badge & Headline */}
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="tracking-wide uppercase text-[11px] font-semibold">Private Admin Workspace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Manage your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                digital presence.
              </span>
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-lg leading-relaxed">
              One central workspace to manage your portfolio, technical skills, projects, and professional achievements.
            </p>
          </div>

          {/* Interactive Terminal Card */}
          <div className="pt-2">
            <TerminalCard />
          </div>
        </div>

        {/* Right Column: Admin Login Form */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md bg-[#0f172a]/90 border border-slate-800/90 rounded-2xl p-8 sm:p-10 shadow-2xl shadow-black/80 backdrop-blur-xl relative">
            
            {/* Header */}
            <div className="space-y-2 mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                Welcome Back
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Admin Login
              </h2>
              <p className="text-sm text-slate-400">
                Enter your credentials to access your portfolio dashboard.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mb-6 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center space-x-2">
                <span className="font-semibold">Error:</span>
                <span>{error}</span>
              </div>
            )}

            {/* Hint Notice */}
            <div className="mb-6 p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs flex items-start space-x-2">
              <Info size={16} className="mt-0.5 text-emerald-400 shrink-0" />
              <div>
                <span className="font-semibold">Demo credentials pre-filled:</span>
                <span className="block text-slate-300 mt-0.5 font-mono text-[11px]">
                  admin@example.com / admin123
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-700/80 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Lock size={16} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-11 py-2.5 bg-[#090e17] border border-slate-700/80 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Options Row */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center space-x-2 cursor-pointer text-slate-400 hover:text-slate-200">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-[#090e17] border-slate-700 text-emerald-500 focus:ring-emerald-500/20 focus:ring-offset-0 focus:ring-1"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotNotice(true)}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                >
                  Forgot password?
                </button>
              </div>

              {forgotNotice && (
                <div className="p-2.5 rounded-lg bg-slate-800 text-slate-300 text-xs">
                  For password reset, use the default <span className="font-mono text-emerald-400">admin123</span> or configure the master secret in the environment file.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all transform active:scale-[0.99] disabled:opacity-50"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
                {!loading && <ArrowRight size={16} />}
              </button>

              {/* Security indicator */}
              <div className="pt-4 flex items-center justify-center space-x-2 text-slate-400 text-xs">
                <ShieldCheck size={15} className="text-emerald-400" />
                <span>Secure administrator access</span>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
