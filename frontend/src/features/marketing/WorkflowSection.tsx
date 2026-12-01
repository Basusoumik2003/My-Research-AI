import { motion } from 'framer-motion';
import { LuFolderKanban, LuLayers, LuSearch, LuSparkles } from 'react-icons/lu';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '@/theme/motion';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Find relevant academic research.',
    detail: 'Search scholarly sources by topic, author, DOI, or year with transparent access metadata.',
    icon: LuSearch,
  },
  {
    number: '02',
    title: 'Organize',
    description: 'Save papers and upload your own documents.',
    detail: 'Curate project libraries, collections, and private PDFs with tracked indexing status.',
    icon: LuFolderKanban,
  },
  {
    number: '03',
    title: 'Analyze',
    description: 'Ask questions and extract research evidence.',
    detail: 'Query across multiple papers and inspect every claim directly at its source page.',
    icon: LuSparkles,
  },
  {
    number: '04',
    title: 'Synthesize',
    description: 'Compare findings and build literature reviews.',
    detail: 'Review extracted methodologies and export structured matrices and academic bibliographies.',
    icon: LuLayers,
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="bg-[#FAF9F6] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          title="From Research Discovery to Meaningful Insights"
          description="A clear four-stage scholarly workflow designed to preserve provenance from your initial query to final literature synthesis."
        />

        <motion.ol
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative mt-9 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Horizontal desktop connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-[#E0DAD0] lg:block"
          />

          {WORKFLOW_STEPS.map(({ number, title, description, detail, icon: Icon }) => (
            <motion.li
              key={number}
              variants={fadeUpVariants}
              className="relative flex flex-col rounded-[16px] border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_rgba(23,43,69,0.04)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#F9EAE7] text-[#D4564D]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-editorial text-2xl font-semibold text-[#172B45]/25 tabular-nums">
                  {number}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#172B45]">{title}</h3>
              <p className="mt-2 text-sm font-medium text-[#172B45]/90">{description}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5E6672]">{detail}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
