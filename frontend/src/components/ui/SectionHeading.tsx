interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#D4564D]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-editorial text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#172B45] sm:text-4xl lg:text-[42px] [text-wrap:balance]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-[1.65] text-[#5E6672] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
