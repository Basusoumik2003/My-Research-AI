import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'explore';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type ButtonAsLink = SharedProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
};

type ButtonAsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type AppButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D4564D] text-white hover:bg-[#BF4840] active:bg-[#AA3E37] shadow-[0_2px_10px_rgba(212,86,77,0.22)]',
  secondary:
    'bg-white text-[#172B45] border border-[#CBD2DA] hover:border-[#172B45] hover:bg-[#FAF9F6]',
  ghost:
    'bg-transparent text-[#172B45] hover:text-[#D4564D] hover:bg-[#FAF9F6]',
  explore:
    'bg-[#F0F3F7] text-[#172B45] hover:bg-[#E4E9F0] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm gap-1.5 rounded-[10px]',
  md: 'min-h-[44px] px-5 py-2.5 text-[15px] gap-2 rounded-[10px]',
  lg: 'min-h-[48px] px-6 py-3 text-[15px] gap-2 rounded-[12px]',
};

export function Button(props: AppButtonProps) {
  const { variant = 'primary', size = 'md', children, className = '' } = props;

  const classes = [
    'inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0',
    'transition-colors duration-150 cursor-pointer',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D]',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} aria-label={props.ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, size: _s, children: _c, className: _cl, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, children: _c, className: _cl, type = 'button', ...buttonProps } =
    props;
  return (
    <button type={type} {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
