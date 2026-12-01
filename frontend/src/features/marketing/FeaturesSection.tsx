import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LuArrowRight,
  LuCompass,
  LuLayers,
  LuLibrary,
  LuQuote,
  LuSearch,
  LuSparkles,
} from 'react-icons/lu';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '@/theme/motion';

const FEATURES = [
  {
    id: 'feature-discovery',
    icon: LuSearch,
    title: 'Research Discovery',
    description: 'Discover academic papers across scholarly sources.',
    extended:
      'Search canonical scholarly metadata, deduplicate records by DOI and provider identifiers, and inspect open-access availability before saving papers to your project.',
    targetHref: '#hero-preview',
  },
  {
    id: 'feature-copilot',
    icon: LuSparkles,
    title: 'AI Research Copilot',
    description: 'Ask questions and receive evidence-grounded answers from research documents.',
    extended:
      'Combine hybrid semantic and lexical retrieval over authorized project documents so every factual statement links directly to source passages.',
    targetHref: '#copilot',
  },
  {
    id: 'feature-library',
    icon: LuLibrary,
    title: 'Private Research Library',
    description: 'Upload, organize and search your own research documents.',
    extended:
      'Store PDF and DOCX files with version tracking, tags, collections, and transparent ingestion status—private to your workspace by default.',
    targetHref: '#workflow',
  },
  {
    id: 'feature-literature',
    icon: LuLayers,
    title: 'Literature Review',
    description: 'Extract research objectives, methodologies, datasets and findings.',
    extended:
      'Build structured comparison matrices across selected studies while preserving exact quotes and allowing researchers to verify or correct every field.',
    targetHref: '#workflow',
  },
  {
    id: 'feature-gaps',
    icon: LuCompass,
    title: 'Research Gap Analysis',
    description: 'Explore potential gaps and connections within your selected research corpus.',
    extended:
      'Surface underrepresented methods, reported limitations, and conflicting findings across a clearly defined corpus scope with researcher review.',
    targetHref: '#copilot',
  },
  {
    id: 'feature-citations',
    icon: LuQuote,
    title: 'Citation Management',
    description: 'Organize references and export citations in academic formats.',
    extended:
      'Keep provenance intact from discovery through synthesis and export clean references in standard academic formats such as BibTeX and RIS.',
    targetHref: '#workflow',
  },
];

export function FeaturesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="platform" className="bg-[#FAF9F6] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          title="Everything You Need to Move Research Forward"
          description="Six focused capabilities designed to keep scholarly discovery, private knowledge bases, and evidence-grounded analysis in one coherent workspace."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map(({ id, icon: Icon, title, description, extended }) => {
            const isExpanded = expandedId === id;
            return (
              <motion.article
                key={id}
                id={id}
                variants={fadeUpVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="group flex flex-col justify-between rounded-[16px] border border-[#E5E7EB] bg-white p-7 transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(23,43,69,0.08)]"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#F9EAE7] text-[#D4564D] transition-colors duration-150 group-hover:bg-[#D4564D] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[#172B45]">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#5E6672]">
                    {description}
                  </p>
                  {isExpanded && (
                    <p className="mt-3 border-t border-[#F0EDE7] pt-3 text-sm leading-relaxed text-[#172B45]/85">
                      {extended}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4564D] transition-colors hover:text-[#BF4840] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                  >
                    <span>{isExpanded ? 'Show less' : 'Explore feature'}</span>
                    <LuArrowRight
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isExpanded ? 'rotate-90' : 'group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
