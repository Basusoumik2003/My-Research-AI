import { motion } from 'framer-motion';
import { LuArrowUpRight } from 'react-icons/lu';
import { EXPLORE_COLUMNS } from '@/constants/navigation';
import { dropdownVariants } from '@/theme/motion';

interface ExploreMegaMenuProps {
  id: string;
  onNavigate: (href: string) => void;
}

export function ExploreMegaMenu({ id, onNavigate }: ExploreMegaMenuProps) {
  return (
    <motion.div
      id={id}
      role="region"
      aria-label="Explore My Research"
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-0 right-0 top-full z-50 mt-3 rounded-[16px] border border-[#E5E7EB] bg-white p-7 shadow-[0_20px_50px_rgba(23,43,69,0.12)]"
    >
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
        {EXPLORE_COLUMNS.map((column) => (
          <div key={column.heading}>
            <p className="mb-3 border-b border-[#F0EDE7] pb-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#5E6672]">
              {column.heading}
            </p>
            <ul className="space-y-1.5">
              {column.items.map(({ label, description, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(href);
                    }}
                    className="group flex items-start gap-3 rounded-[12px] p-2.5 transition-colors duration-150 hover:bg-[#FAF9F6] focus-visible:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-[#D4564D]"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F0F3F7] text-[#172B45] transition-colors duration-150 group-hover:bg-[#F9EAE7] group-hover:text-[#D4564D]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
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
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EDE7] pt-5">
        <p className="text-sm text-[#5E6672]">
          Need a shared workspace for your department or research lab?
        </p>
        <a
          href="/#institutions"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/#institutions');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4564D] hover:text-[#BF4840] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
        >
          Explore Institutional Solutions
          <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
}
