import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  BriefcaseBusiness,
  Loader2,
  Mail,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import type { AuthResponse } from "../types/job.types";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const currentYear = new Date().getFullYear();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post<AuthResponse>("/auth/login", {
        email: email.trim(),
        password,
      });

      const { token, user, message } = response.data;

      login(token, user);

      toast.success(message || "Login successful!");

      navigate("/dashboard", { replace: true });
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } }).response?.data
          ?.message || "Login failed. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const previewJobs = [
    {
      initial: "G",
      company: "Google",
      role: "Frontend Engineer",
      status: "Interview",
      badge: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      iconBg: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    },
    {
      initial: "A",
      company: "Amazon",
      role: "React Developer",
      status: "Offer",
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      iconBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50 selection:bg-blue-500/30 selection:text-blue-200">
      {/* Background Grid & Ambient Spotlights */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_65%,transparent_100%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 py-8 sm:px-8 lg:px-12">
        {/* Top Navigation */}
        <header className="flex items-center justify-between">
          <Link to="/" className="group inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25 ring-1 ring-white/20 transition duration-300 group-hover:scale-105">
              <BriefcaseBusiness size={20} />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-white">
              Dev
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Tracker
              </span>
            </span>
          </Link>

          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:text-sm"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            Back to Home
          </Link>
        </header>

        {/* Main Content */}
        <main className="my-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column - Login Form */}
          <div className="mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-lg">
            <div className="relative">
              {/* Outer Glow */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500/20 via-cyan-500/10 to-indigo-500/20 blur-xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-7 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-10">
                {/* Top Border */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
                  aria-hidden="true"
                />

                {/* Heading */}
                <div className="mb-8">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                    <Sparkles size={12} className="text-blue-400" />
                    Welcome Back
                  </div>

                  <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Sign in to your workspace
                  </h1>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Enter your credentials to access your job pipeline,
                    interview schedules, and analytics.
                  </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Email Address
                    </label>

                    <div className="group relative">
                      <Mail
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors duration-200 group-focus-within:text-blue-400"
                      />

                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Password
                    </label>

                    <div className="group relative">
                      <LockKeyhole
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors duration-200 group-focus-within:text-blue-400"
                      />

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.07] hover:text-white"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 ring-1 ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-400 hover:shadow-blue-500/40 disabled:pointer-events-none disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign In to Dashboard
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </form>

                {/* Register Footer */}
                <div className="mt-7 border-t border-white/[0.08] pt-6 text-center text-sm text-slate-400">
                  New to DevTracker?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    Create a free account
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Showcase */}
          <div className="relative hidden lg:col-span-6 lg:block">
            {/* Background Halo */}
            <div
              className="pointer-events-none absolute -inset-10 rounded-full bg-blue-600/10 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <Sparkles size={13} />
                Built for Modern Developers
              </div>

              <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
                Turn your job hunt into a{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  structured pipeline.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
                Ditch messy spreadsheets. Track every application, interview
                stage, and offer with real-time clarity.
              </p>

              {/* Pipeline Snapshot */}
              <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/75 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Pipeline Snapshot
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Example application activity
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                    <TrendingUp size={14} />
                    +24% Interview Rate
                  </div>
                </div>

                {/* Preview Jobs */}
                <div className="space-y-3">
                  {previewJobs.map((item) => (
                    <div
                      key={item.company}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-slate-950/70 p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${item.iconBg}`}
                        >
                          {item.initial}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {item.company}
                          </p>

                          <p className="truncate text-xs text-slate-400">
                            {item.role}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.badge}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Feature Checklist */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-emerald-400"
                    />
                    Instant status filters
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <ShieldCheck
                      size={15}
                      className="shrink-0 text-emerald-400"
                    />
                    Private & secure data
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Copyright */}
        <footer className="border-t border-white/[0.08] pt-6 text-center text-xs text-slate-500">
          © {currentYear} DevTracker. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Login;
