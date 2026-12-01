import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, FileText, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const HIGHLIGHTS = [
  {
    icon: FolderKanban,
    title: 'Structured Research Projects',
    description: 'Track objectives, research questions, milestones, and linked papers in one private workspace.',
  },
  {
    icon: BookOpen,
    title: 'Centralized Paper Library',
    description: 'Search across your saved manuscripts by title, author, year, DOI, and processing state.',
  },
  {
    icon: FileText,
    title: 'Streamlined PDF Uploads',
    description: 'Bring multiple papers into your workspace, tag them cleanly, and link them straight to active studies.',
  },
];

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#202B3C] lg:grid lg:grid-cols-12">
      {/* Left Editorial Panel (Desktop) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#202B3C] px-10 py-10 text-white lg:col-span-5 lg:flex xl:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]"
        />

        <div className="relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/75 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to My Research home</span>
          </Link>

          <div className="mt-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E97861]">
              Personal Research Workspace
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.15] text-white [text-wrap:balance]">
              Organize your scholarship with calm clarity.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Built for individual students, PhD scholars, professors, and independent researchers
              who want every paper, note, and project structured in one private library.
            </p>
          </div>

          <ul className="mt-10 space-y-6">
            {HIGHLIGHTS.map(({ icon: Icon, title: itemTitle, description }) => (
              <li key={itemTitle} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/15 bg-white/5 text-[#E97861]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">{itemTitle}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-5 text-xs text-white/60">
          Private by default · Your projects and uploaded manuscripts stay in your personal workspace.
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-7 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mx-auto w-full max-w-[480px]"
        >
          <div className="mb-7 flex items-center justify-between">
            <Link
              to="/"
              aria-label="My Research — Home"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97861]"
            >
              <img
                src="/assets/my-research-logo.png"
                alt="My Research"
                referrerPolicy="no-referrer"
                className="h-auto w-[108px] object-contain"
              />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] transition-colors hover:text-[#202B3C] lg:hidden"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </div>

          <div className="rounded-[18px] border border-[#EAE7E1] bg-white p-6 shadow-[0_8px_28px_rgba(32,43,60,0.05)] sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#202B3C] sm:text-[28px]">
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
