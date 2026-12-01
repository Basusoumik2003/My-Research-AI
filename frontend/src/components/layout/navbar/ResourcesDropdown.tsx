import { motion } from 'framer-motion';
import { RESOURCES_ITEMS } from '@/constants/navigation';
import { dropdownVariants } from '@/theme/motion';

interface ResourcesDropdownProps {
  id: string;
  onNavigate: (href: string) => void;
}

export function ResourcesDropdown({ id, onNavigate }: ResourcesDropdownProps) {
  return (
    <motion.div
      id={id}
      role="menu"
      aria-label="Research resources"
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-1/2 top-full z-50 mt-3 w-[350px] -translate-x-1/2 rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-[0_16px_40px_rgba(23,43,69,0.12)]"
    >
      <div className="space-y-1">
        {RESOURCES_ITEMS.map(({ label, description, href, icon: Icon }) => (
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
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F0F3F7] text-[#172B45] transition-colors duration-150 group-hover:bg-[#F9EAE7] group-hover:text-[#D4564D]">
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
