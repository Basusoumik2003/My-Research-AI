import { useCallback } from 'react';
import { LuBookOpen, LuCompass, LuMail, LuMapPin, LuMegaphone, LuPhone } from 'react-icons/lu';
import { useLocation, useNavigate } from 'react-router-dom';

const FOOTER_LEFT_LINKS = [
  { label: 'Research Discovery', href: '/#feature-discovery' },
  { label: 'AI Research Copilot', href: '/#copilot' },
  { label: 'Research Library', href: '/#feature-library' },
  { label: 'Literature Review', href: '/#feature-literature' },
  { label: 'Pricing', href: '/#pricing' },
];

const FOOTER_RIGHT_LINKS = [
  { label: 'About My Research', href: '/company/about' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Research Guides', href: '/resources/guides' },
  { label: 'Documentation', href: '/resources/documentation' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === '/#top' || href === '/') {
        if (location.pathname === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          navigate('/');
        }
        return;
      }

      if (href.startsWith('/#')) {
        const targetId = href.slice(2);
        if (location.pathname === '/') {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          navigate(href);
        }
        return;
      }

      navigate(href);
    },
    [location.pathname, navigate]
  );

  return (
    <footer className="bg-white pt-10 pb-8 text-[#172B45] sm:pt-12 lg:pt-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Rounded Editorial Grid Card */}
        <div className="relative rounded-[28px] border border-[#E5EAF1] bg-[#F4F7FB]">
          {/* Subtle Architectural Grid Background (clipped cleanly to card radius) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] bg-[linear-gradient(to_right,rgba(23,43,69,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,43,69,0.045)_1px,transparent_1px)] bg-[size:64px_64px]"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 px-5 pt-8 sm:px-8 sm:pt-10 lg:grid-cols-12 lg:items-end lg:gap-6 lg:px-10 lg:pt-0">
            {/* Left Column: Logo + Deep Navy Reach Us Card */}
            <div className="lg:col-span-4 lg:py-10">
              <a
                href="/#top"
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate('/#top');
                }}
                aria-label="My Research — Back to top"
                className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4564D]"
              >
                <img
                  src="/assets/my-research-logo.png"
                  alt="My Research"
                  referrerPolicy="no-referrer"
                  className="h-auto w-[142px] sm:w-[156px] object-contain"
                />
              </a>

              {/* Deep Navy Contact Card with Coral Angled Reach Us Ribbon */}
              <div className="relative mt-7 overflow-hidden rounded-[22px] bg-[#172B45] px-6 pt-14 pb-7 text-white shadow-[0_14px_34px_rgba(23,43,69,0.16)]">
                <div
                  className="absolute left-0 top-0 rounded-br-[18px] bg-[#D4564D] px-6 py-2.5 pr-8 text-sm font-semibold tracking-wide text-white shadow-xs"
                >
                  Reach Us
                </div>

                <ul className="space-y-4 text-sm">
                  <li>
                    <a
                      href="tel:+918018246346"
                      className="group flex items-center gap-3 text-white/95 transition-colors hover:text-[#F8C8C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                    >
                      <LuPhone
                        className="h-4 w-4 shrink-0 text-[#D4564D] group-hover:text-[#F07862]"
                        aria-hidden="true"
                      />
                      <span className="font-semibold tabular-nums">+91 8018246346</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="mailto:info@skillzage.com"
                      className="group flex items-center gap-3 text-white/95 transition-colors hover:text-[#F8C8C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                    >
                      <LuMail
                        className="h-4 w-4 shrink-0 text-[#D4564D] group-hover:text-[#F07862]"
                        aria-hidden="true"
                      />
                      <span className="font-semibold break-all">info@skillzage.com</span>
                    </a>
                  </li>

                  <li className="flex items-start gap-3 text-white/85">
                    <LuMapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4564D]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">
                      Fortune Tower, Maitri Vihar
                      <br />
                      Bhubaneswar
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Center Column: Editorial Tagline + Two Link Columns + Floating Quick-Action Dock */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-10 lg:pl-4">
              <div>
                <h2 className="font-editorial text-[26px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#172B45] sm:text-[32px] xl:text-[36px] [text-wrap:balance]">
                  Your Intelligent
                  <br />
                  <span className="text-[#D4564D]">Research</span> Workspace
                  <LuMegaphone
                    aria-hidden="true"
                    className="ml-2.5 inline-block h-7 w-7 -translate-y-1 text-[#D4564D]"
                  />
                </h2>

                <nav
                  aria-label="Footer navigation"
                  className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:gap-x-10"
                >
                  <ul className="space-y-3">
                    {FOOTER_LEFT_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(event) => {
                            event.preventDefault();
                            handleNavigate(link.href);
                          }}
                          className="text-sm font-medium text-[#172B45]/90 transition-colors hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <ul className="space-y-3">
                    {FOOTER_RIGHT_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(event) => {
                            event.preventDefault();
                            handleNavigate(link.href);
                          }}
                          className="text-sm font-medium text-[#172B45]/90 transition-colors hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Floating Quick-Contact & Action Dock */}
              <div className="mt-9 flex justify-center lg:justify-start">
                <div className="inline-flex items-center gap-3 rounded-[14px] border border-[#E5EAF1] bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(23,43,69,0.08)]">
                  <a
                    href="mailto:info@skillzage.com"
                    aria-label="Email info@skillzage.com"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172B45] transition-colors hover:bg-[#F9EAE7] hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                  >
                    <LuMail className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="h-4 w-px bg-[#CBD2DA]" />
                  <a
                    href="tel:+918018246346"
                    aria-label="Call +91 8018246346"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172B45] transition-colors hover:bg-[#F9EAE7] hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                  >
                    <LuPhone className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="h-4 w-px bg-[#CBD2DA]" />
                  <a
                    href="/#platform"
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate('/#platform');
                    }}
                    aria-label="Explore My Research Platform"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172B45] transition-colors hover:bg-[#F9EAE7] hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                  >
                    <LuCompass className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="h-4 w-px bg-[#CBD2DA]" />
                  <a
                    href="/resources/guides"
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate('/resources/guides');
                    }}
                    aria-label="Read Research Guides"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172B45] transition-colors hover:bg-[#F9EAE7] hover:text-[#D4564D] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                  >
                    <LuBookOpen className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Graduate Scholar Cutout rising cleanly above top edge on desktop */}
            <div className="relative flex items-end justify-center lg:col-span-3 lg:min-h-[380px] lg:justify-end">
              <img
                src="/assets/scholar-graduate.png"
                alt="Graduate scholar holding research books"
                referrerPolicy="no-referrer"
                className="pointer-events-none select-none h-[280px] w-auto object-contain object-bottom sm:h-[330px] lg:absolute lg:bottom-0 lg:right-0 lg:h-[455px] xl:h-[485px]"
              />
            </div>
          </div>
        </div>

        {/* Quiet Legal & Copyright Bar */}
        <div className="mt-6 flex flex-col gap-3 px-2 text-xs text-[#5E6672] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} My Research. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/legal/privacy"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate('/legal/privacy');
              }}
              className="transition-colors hover:text-[#172B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
            >
              Privacy Policy
            </a>
            <a
              href="/legal/terms"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate('/legal/terms');
              }}
              className="transition-colors hover:text-[#172B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
            >
              Terms of Service
            </a>
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate('/contact');
              }}
              className="transition-colors hover:text-[#172B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
