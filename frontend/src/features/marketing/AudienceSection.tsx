import { motion } from 'framer-motion';
import { LuBookOpen, LuBuilding2, LuGraduationCap, LuMicroscope } from 'react-icons/lu';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '@/theme/motion';

const AUDIENCES = [
  {
    id: 'audience-students',
    icon: LuGraduationCap,
    title: 'Students & PhD Scholars',
    description: 'Organize research and understand academic papers.',
    detail: 'Keep thesis reading lists structured and trace every note back to its exact page.',
  },
  {
    id: 'audience-professors',
    icon: LuBookOpen,
    title: 'Professors & Academics',
    description: 'Analyze literature and guide research projects.',
    detail: 'Share curated collections, supervise literature matrices, and review evidence together.',
  },
  {
    id: 'audience-researchers',
    icon: LuMicroscope,
    title: 'Independent Researchers',
    description: 'Build personal knowledge bases and discover connections.',
    detail: 'Combine global scholarly discovery with private, searchable document libraries.',
  },
  {
    id: 'audience-institutions',
    icon: LuBuilding2,
    title: 'Universities & Institutions',
    description: 'Enable collaborative research and institutional knowledge sharing.',
    detail: 'Support departments and research groups with tenant isolation and clear governance.',
  },
];

export function AudienceSection() {
  return (
    <section
      id="solutions"
      className="border-y border-[#E6E1D8] bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          title="Designed for Every Research Journey"
          description="Whether you are writing your first literature review or leading an institutional research program, My Research adapts to how scholars actually work."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AUDIENCES.map(({ id, icon: Icon, title, description, detail }) => (
            <motion.article
              key={id}
              id={id}
              variants={fadeUpVariants}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col rounded-[16px] border border-[#E5E7EB] bg-[#FAF9F6] p-6 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(23,43,69,0.07)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white text-[#D4564D] border border-[#E6E1D8]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#172B45]">{title}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#172B45]/90">
                {description}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E6672]">{detail}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
