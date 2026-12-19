import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  ArrowUp,
  CircleHelp,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/#home" },
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Benefits", href: "/#benefits" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-slate-950">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -bottom-40 left-1/4 h-72 w-72 rounded-full bg-blue-600/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Branding */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 text-white shadow-lg shadow-blue-500/20 ring-1 ring-white/20 transition duration-300 group-hover:scale-105">
                <BriefcaseBusiness size={21} />
              </div>

              <span className="text-xl font-extrabold tracking-tight text-white">
                Dev
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Tracker
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Your personal job application tracker. Organize opportunities,
              monitor progress, and stay focused on your career goals.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.07] px-3 py-1.5 text-xs font-medium text-blue-300">
              <Sparkles size={13} />
              Organize. Track. Grow.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    <ArrowRight
                      size={13}
                      className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-400"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Your Account
            </h3>

            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                >
                  <ArrowRight
                    size={13}
                    className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                  Create Free Account
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                >
                  <ArrowRight
                    size={13}
                    className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                  Sign In
                </Link>
              </li>

              <li>
                <Link
                  to="/dashboard"
                  className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                >
                  <ArrowRight
                    size={13}
                    className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Help & Support
            </h3>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Have questions or feedback? We'd be happy to hear from you.
            </p>

            <a
              href="mailto:contact@devtracker.com"
              className="group mt-5 inline-flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/[0.06]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10">
                <Mail size={17} className="text-blue-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500">Email us</p>
                <p className="text-sm font-medium text-slate-200 transition-colors group-hover:text-blue-300">
                  Contact Support
                </p>
              </div>
            </a>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <CircleHelp size={14} />
              We're here to help.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/[0.08] pt-7 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm text-slate-500">
              © {currentYear} DevTracker. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Built to make your job search more organized.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
