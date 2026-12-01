import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowUpRight, LuChevronDown } from 'react-icons/lu';
import {
  PLATFORM_ITEMS,
  RESOURCES_ITEMS,
  SOLUTIONS_ITEMS,
  type NavItem,
} from '@/constants/navigation';
import { Button } from '@/components/ui/Button';
import { EASE_OUT_EXPO } from '@/theme/motion';

interface MobileNavigationProps {
  id: string;
  onNavigate: (href: string) => void;
  onClose: () => void;
}

type AccordionKey = 'platform' | 'solutions' | 'resources';

const ACCORDION_GROUPS: { key: AccordionKey; label: string; items: NavItem[] }[] = [
  { key: 'platform', label: 'Platform', items: PLATFORM_ITEMS },
  { key: 'solutions', label: 'Solutions', items: SOLUTIONS_ITEMS },
  { key: 'resources', label: 'Resources', items: RESOURCES_ITEMS },
];

export function MobileNavigation({ id, onNavigate, onClose }: MobileNavigationProps) {
  const [expandedGroup, setExpandedGroup] = useState<AccordionKey | null>('platform');

  const handleLinkClick = (href: string) => {
    onClose();
    onNavigate(href);
  };

  return (
    <motion.div
      id={id}
      role="dialog"
      aria-modal="false"
      aria-label="Mobile navigation"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE_OUT_EXPO } }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[calc(100vh-104px)] overflow-y-auto rounded-[16px] border border-[#E5E7EB] bg-white p-4 shadow-[0_20px_48px_rgba(23,43,69,0.14)] lg:hidden"
    >
      <nav aria-label="Mobile primary navigation" className="divide-y divide-[#F0EDE7]">
        <div className="pb-2">
          <a
            href="/#top"
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('/#top');
            }}
            className="flex min-h-[44px] items-center rounded-[10px] px-3 text-[15px] font-bold text-[#D4564D] hover:bg-[#FAF9F6]"
          >
            Home
          </a>
        </div>

        {ACCORDION_GROUPS.map((group) => {
          const isOpen = expandedGroup === group.key;
          return (
            <div key={group.key} className="py-1.5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedGroup(isOpen ? null : group.key)}
                className="flex min-h-[44px] w-full items-center justify-between rounded-[10px] px-3 text-[15px] font-bold text-[#172B45] hover:bg-[#FAF9F6] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4564D]"
              >
                <span>{group.label}</span>
                <LuChevronDown
                  className={`h-4 w-4 text-[#5E6672] transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#D4564D]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto', transition: { duration: 0.18 } }}
                    exit={{ opacity: 0, height: 0, transition: { duration: 0.14 } }}
                    className="overflow-hidden pl-2 pt-1 pb-2"
                  >
                    {group.items.map(({ label, description, href, icon: Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          onClick={(event) => {
                            event.preventDefault();
                            handleLinkClick(href);
                          }}
                          className="flex items-start gap-3 rounded-[10px] px-3 py-2.5 hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F9EAE7] text-[#D4564D]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#172B45]">{label}</p>
                            <p className="mt-0.5 text-xs leading-snug text-[#5E6672]">
                              {description}
                            </p>
                          </div>
                        </a>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <div className="pt-2">
          <a
            href="/#pricing"
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('/#pricing');
            }}
            className="flex min-h-[44px] items-center rounded-[10px] px-3 text-[15px] font-bold text-[#172B45] hover:bg-[#FAF9F6]"
          >
            Pricing
          </a>
        </div>
      </nav>

      <div className="mt-4 flex flex-col gap-2.5 border-t border-[#F0EDE7] pt-4 sm:flex-row">
        <Button
          variant="secondary"
          size="md"
          className="w-full sm:flex-1"
          onClick={() => handleLinkClick('/sign-in')}
        >
          Sign In
        </Button>
        <Button
          variant="primary"
          size="md"
          className="w-full sm:flex-1"
          onClick={() => handleLinkClick('/get-started')}
        >
          Get Started
          <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </motion.div>
  );
}
