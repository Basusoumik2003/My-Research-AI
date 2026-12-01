import { LuChevronDown } from 'react-icons/lu';

interface NavLinkProps {
  label: string;
  href?: string;
  isActive?: boolean;
  hasDropdown?: boolean;
  isOpen?: boolean;
  controlsId?: string;
  onClick?: () => void;
}

export function NavLink({
  label,
  href,
  isActive = false,
  hasDropdown = false,
  isOpen = false,
  controlsId,
  onClick,
}: NavLinkProps) {
  const baseClasses = [
    'inline-flex items-center gap-1.5 px-2.5 py-2 text-[15px] font-bold whitespace-nowrap shrink-0 rounded-lg',
    'transition-colors duration-150 cursor-pointer',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D]',
    isActive || isOpen
      ? 'text-[#D4564D]'
      : 'text-[#172B45] hover:text-[#D4564D]',
  ].join(' ');

  if (hasDropdown) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={controlsId}
        className={baseClasses}
      >
        <span>{label}</span>
        <LuChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${
            isOpen ? 'rotate-180 text-[#D4564D]' : 'text-[#5E6672]'
          }`}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={(event) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      aria-current={isActive ? 'page' : undefined}
      className={baseClasses}
    >
      {label}
    </a>
  );
}
