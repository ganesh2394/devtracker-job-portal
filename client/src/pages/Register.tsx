import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  BriefcaseBusiness,
  Loader2,
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Layers,
  BarChart3,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import type { AuthResponse } from "../types/job.types";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const currentYear = new Date().getFullYear();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Password strength indicator
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) {
      return { score: 0, label: "", color: "bg-white/10" };
    }

    if (pwd.length < 6) {
      return { score: 1, label: "Too short", color: "bg-rose-500" };
    }

    const hasMixed = /[A-Z]/.test(pwd) && /[0-9]/.test(pwd);

    if (pwd.length >= 8 && hasMixed) {
      return { score: 3, label: "Strong", color: "bg-emerald-400" };
    }

    return { score: 2, label: "Good", color: "bg-amber-400" };
  };

  const strength = getPasswordStrength(password);

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  // Registration handler
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    if (name.trim().length < 2) {
      toast.error("Name must contain at least 2 characters");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post<AuthResponse>("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      const { token, user, message } = response.data;

      // Save authentication details
      register(token, user);

      toast.success(message || "Account created successfully!");

      // Redirect to dashboard
      navigate("/dashboard", { replace: true });
    } catch (error: unknown) {
      const message =
        (
          error as {
            response?: {
              data?: {
                message?: string;
              };
            };
          }
        ).response?.data?.message ||
        "Registration failed. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Layers,
      title: "Structured Application Pipeline",
      desc: "Track Applied, Interviewing, Offer, and Rejected statuses effortlessly.",
      iconStyle: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    },
    {
      icon: BarChart3,
      title: "Application Analytics",
      desc: "Visualize your response rates and monitor your weekly progress.",
      iconStyle: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    },
    {
      icon: ShieldCheck,
      title: "Private & Secure Storage",
      desc: "Your notes, job links, and salary expectations stay strictly yours.",
      iconStyle: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50 selection:bg-blue-500/30 selection:text-blue-200">
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_65%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Ambient Spotlights */}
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
        <main className="my-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column - Registration Form */}
          <div className="mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-lg">
            <div className="relative">
              {/* Outer Glow */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500/20 via-cyan-500/10 to-indigo-500/20 blur-xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-7 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-9">
                {/* Top Border */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
                  aria-hidden="true"
                />

                {/* Heading */}
                <div className="mb-7">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                    <Sparkles size={12} className="text-blue-400" />
                    Free Forever Account
                  </div>

                  <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Create your account
                  </h1>

                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Start organizing your job applications and tracking
                    interviews in seconds.
                  </p>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Full Name
                    </label>

                    <div className="group relative">
                      <User
                        size={18}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors duration-200 group-focus-within:text-blue-400"
                      />

                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={50}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Password
                      </label>

                      {password.length > 0 && (
                        <span className="text-[11px] font-medium text-slate-400">
                          {strength.label}
                        </span>
                      )}
                    </div>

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
                        placeholder="Minimum 6 characters"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        maxLength={100}
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3 pl-11 pr-12 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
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

                    {/* Password Strength Meter */}
                    {password.length > 0 && (
                      <div className="mt-3 flex gap-2">
                        {[1, 2, 3].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              strength.score >= level
                                ? strength.color
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="confirmPassword"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Confirm Password
                      </label>

                      {confirmPassword.length > 0 && (
                        <span
                          className={`text-[11px] font-medium ${
                            passwordsMatch
                              ? "text-emerald-400"
                              : "text-rose-400"
                          }`}
                        >
                          {passwordsMatch ? "Passwords match" : "Does not match"}
                        </span>
                      )}
                    </div>

                    <div className="group relative">
                      <ShieldCheck
                        size={18}
                        className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                          passwordsMatch
                            ? "text-emerald-400"
                            : "text-slate-500 group-focus-within:text-blue-400"
                        }`}
                      />

                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-xl border border-white/10 bg-slate-950/75 py-3 pl-11 pr-12 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/20 focus:border-blue-500/70 focus:bg-slate-950 focus:ring-4 focus:ring-blue-500/15"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.07] hover:text-white"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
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
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Free Account
                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </form>

                {/* Login Footer */}
                <div className="mt-7 border-t border-white/[0.08] pt-6 text-center text-sm text-slate-400">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Showcase */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <div
              className="pointer-events-none absolute -inset-10 rounded-full bg-blue-600/10 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <Sparkles size={13} />
                Your Personal Career Command Center
              </div>

              <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
                Land your next tech role{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  with total clarity.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
                Set up your workspace in under a minute. Keep every role,
                salary detail, and interview stage organized in one place.
              </p>

              {/* Feature Highlights */}
              <div className="mt-10 space-y-4">
                {features.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20"
                    >
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.iconStyle}`}
                      >
                        <Icon size={19} />
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.desc}
                        </p>
                      </div>

                      <CheckCircle2
                        size={17}
                        className="ml-auto mt-1 shrink-0 text-emerald-400"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Bottom Note */}
              <div className="mt-8 flex items-center gap-3 rounded-xl border border-blue-500/15 bg-blue-500/[0.07] p-4">
                <ShieldCheck
                  size={20}
                  className="shrink-0 text-blue-400"
                />

                <p className="text-xs leading-relaxed text-slate-300">
                  Your account is private. Your job applications and personal
                  information are accessible only to you.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.08] pt-6 text-center text-xs text-slate-500">
          © {currentYear} DevTracker. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Register;