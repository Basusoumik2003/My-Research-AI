import { LuArrowLeft } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { MarketingLayout } from '@/layouts/MarketingLayout';

interface PlaceholderRoutePageProps {
  eyebrow: string;
  title: string;
  description: string;
  milestoneNote: string;
}

export function PlaceholderRoutePage({
  eyebrow,
  title,
  description,
  milestoneNote,
}: PlaceholderRoutePageProps) {
  return (
    <MarketingLayout>
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="rounded-[20px] border border-[#E6E1D8] bg-white p-8 shadow-[0_8px_28px_rgba(23,43,69,0.06)] sm:p-12">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D4564D]">
            {eyebrow}
          </p>
          <h1 className="font-editorial mt-3 text-3xl font-semibold text-[#172B45] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5E6672]">{description}</p>
          <p className="mt-6 rounded-[12px] border border-[#E6E1D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#172B45]">
            {milestoneNote}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" size="md" to="/">
              <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </Button>
            <Button variant="secondary" size="md" to="/#platform">
              Explore Platform
            </Button>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
