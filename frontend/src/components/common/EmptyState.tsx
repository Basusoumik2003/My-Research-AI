import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#EAE7E1] bg-white px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#202B3C]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-editorial mt-4 text-xl font-semibold text-[#202B3C]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6B7280]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
