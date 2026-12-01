import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ExploreMegaMenu } from './navbar/ExploreMegaMenu';
import { MobileNavigation } from './navbar/MobileNavigation';
import { NavLink } from './navbar/NavLink';
import { PlatformDropdown } from './navbar/PlatformDropdown';
import { ResourcesDropdown } from './navbar/ResourcesDropdown';
import { SolutionsDropdown } from './navbar/SolutionsDropdown';

type ActivePanel = 'platform' | 'solutions' | 'resources' | 'explore' | 'mobile' | null;

export function Navbar() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = useWorkspace();

  const closeAll = useCallback(() => setActivePanel(null), []);

  const togglePanel = (panel: Exclude<ActivePanel, null>) => {
    setActivePanel((current) => (current === panel ? null : panel));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeAll();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAll();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeAll]);

  const handleNavigate = useCallback(
    (href: string) => {
      closeAll();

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
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          navigate(href);
        }
        return;
      }

      navigate(href);
    },
    [closeAll, location.pathname, navigate]
  );

  const isHomeActive = location.pathname === '/' && activePanel === null;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[padding] duration-200 ${
        isScrolled ? 'px-3 pt-2.5 sm:px-6 sm:pt-3' : 'px-3 pt-4 sm:px-6 lg:pt-7'
      }`}
    >
      <div ref={containerRef} className="relative mx-auto max-w-[1500px]">
        <div
          className={`flex items-center justify-between gap-4 rounded-[16px] border border-[#E5E7EB]/90 bg-white px-4 transition-shadow duration-200 sm:px-6 lg:h-[78px] lg:px-8 ${
            isScrolled
              ? 'h-[62px] shadow-[0_10px_30px_rgba(23,43,69,0.10)]'
              : 'h-[66px] shadow-[0_6px_24px_rgba(23,43,69,0.07)]'
          }`}
        >
          {/* Left: Official My Research Logo (original proportions & colors preserved) */}
          <a
            href="/#top"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate('/#top');
            }}
            aria-label="My Research — Home"
            className="flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4564D] rounded-lg"
          >
            <img
              src="/assets/my-research-logo.png"
              alt="My Research"
              referrerPolicy="no-referrer"
              className="h-auto w-[82px] sm:w-[96px] lg:w-[112px] object-contain select-none"
            />
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-8"
          >
            <NavLink
              label="Home"
              href="/#top"
              isActive={isHomeActive}
              onClick={() => handleNavigate('/#top')}
            />

            <div className="relative">
              <NavLink
                label="Platform"
                hasDropdown
                isOpen={activePanel === 'platform'}
                controlsId="platform-dropdown-menu"
                onClick={() => togglePanel('platform')}
              />
              <AnimatePresence>
                {activePanel === 'platform' && (
                  <PlatformDropdown id="platform-dropdown-menu" onNavigate={handleNavigate} />
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <NavLink
                label="Solutions"
                hasDropdown
                isOpen={activePanel === 'solutions'}
                controlsId="solutions-dropdown-menu"
                onClick={() => togglePanel('solutions')}
              />
              <AnimatePresence>
                {activePanel === 'solutions' && (
                  <SolutionsDropdown id="solutions-dropdown-menu" onNavigate={handleNavigate} />
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <NavLink
                label="Resources"
                hasDropdown
                isOpen={activePanel === 'resources'}
                controlsId="resources-dropdown-menu"
                onClick={() => togglePanel('resources')}
              />
              <AnimatePresence>
                {activePanel === 'resources' && (
                  <ResourcesDropdown id="resources-dropdown-menu" onNavigate={handleNavigate} />
                )}
              </AnimatePresence>
            </div>

            <NavLink
              label="Pricing"
              href="/#pricing"
              onClick={() => handleNavigate('/#pricing')}
            />
          </nav>

          {/* Right: Desktop Action Buttons (Sign In + Get Started + Explore) */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
              variant="ghost"
              size="md"
              onClick={() => handleNavigate(state.isAuthenticated ? '/dashboard' : '/login')}
              className="px-3.5 !font-bold"
            >
              {state.isAuthenticated ? 'Dashboard' : 'Sign In'}
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={() => handleNavigate(state.isAuthenticated ? '/dashboard' : '/register')}
              className="!font-bold"
            >
              <span>{state.isAuthenticated ? 'Open Workspace' : 'Get Started'}</span>
              <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              variant="explore"
              size="md"
              aria-expanded={activePanel === 'explore'}
              aria-controls="explore-mega-menu"
              onClick={() => togglePanel('explore')}
              className={`!font-bold ${
                activePanel === 'explore' ? 'ring-1 ring-[#D4564D]/40 bg-[#F9EAE7] text-[#D4564D]' : ''
              }`}
            >
              {activePanel === 'explore' ? (
                <LuX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <LuMenu className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Explore</span>
            </Button>
          </div>

          {/* Mobile / Tablet Actions (< 1024px) */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavigate('/get-started')}
              className="hidden sm:inline-flex"
            >
              <span>Get Started</span>
              <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => togglePanel('mobile')}
              aria-expanded={activePanel === 'mobile'}
              aria-controls="mobile-navigation-drawer"
              aria-label={activePanel === 'mobile' ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#F0F3F7] text-[#172B45] transition-colors hover:bg-[#E4E9F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D]"
            >
              {activePanel === 'mobile' ? (
                <LuX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <LuMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Explore Mega Menu (Desktop) */}
        <AnimatePresence>
          {activePanel === 'explore' && (
            <ExploreMegaMenu id="explore-mega-menu" onNavigate={handleNavigate} />
          )}
        </AnimatePresence>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {activePanel === 'mobile' && (
            <MobileNavigation
              id="mobile-navigation-drawer"
              onNavigate={handleNavigate}
              onClose={closeAll}
            />
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
