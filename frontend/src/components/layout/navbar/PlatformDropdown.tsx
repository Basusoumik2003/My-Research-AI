import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import { PLATFORM_ITEMS } from '@/constants/navigation';
import { dropdownVariants } from '@/theme/motion';

interface PlatformDropdownProps {
  id: string;
  onNavigate: (href: string) => void;
}

export function PlatformDropdown({ id, onNavigate }: PlatformDropdownProps) {
  return (
    <motion.div
      id={id}
      role="menu"
      aria-label="Platform capabilities"
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-1/2 top-full z-50 mt-3 w-[640px] -translate-x-1/2 rounded-[16px] border border-[#E5E7EB] bg-white p-5 shadow-[0_16px_40px_rgba(23,43,69,0.12)]"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#F0EDE7] pb-3">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5E6672]">
          Platform Modules
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/#platform')}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#D4564D] hover:text-[#BF4840] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
        >
          View all capabilities
          <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {PLATFORM_ITEMS.map(({ label, description, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            role="menuitem"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(href);
            }}
            className="group flex items-start gap-3.5 rounded-[12px] p-3 transition-colors duration-150 hover:bg-[#FAF9F6] focus-visible:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F9EAE7] text-[#D4564D] transition-colors duration-150 group-hover:bg-[#D4564D] group-hover:text-white">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#172B45] group-hover:text-[#D4564D] transition-colors">
                {label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6672]">
                {description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </motion.div>
  );
}
