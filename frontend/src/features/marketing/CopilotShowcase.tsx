import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuCheck, LuFileText, LuSparkles } from 'react-icons/lu';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, VIEWPORT_ONCE } from '@/theme/motion';

interface CitationSample {
  id: number;
  paperTitle: string;
  authors: string;
  year: number;
  pageNumber: number;
  section: string;
  sourceLabel: string;
  snippet: string;
}

const CITATIONS: CitationSample[] = [
  {
    id: 1,
    paperTitle: 'Vision Transformers for 3D Medical Segmentation: A Multi-Center Benchmark',
    authors: 'H. Chen, M. Kowalski, T. Nguyen',
    year: 2024,
    pageNumber: 9,
    section: 'Limitations & Data Efficiency',
    sourceLabel: 'Private project document · PDF',
    snippet:
      'Pure self-attention architectures underperformed convolutional baselines when annotated volumetric training sets contained fewer than 150 patient scans.',
  },
  {
    id: 2,
    paperTitle: 'Memory-Bounded Volumetric Attention in Clinical MRI Pipelines',
    authors: 'S. Kulkarni, J. Lindholm',
    year: 2025,
    pageNumber: 14,
    section: 'Computational Overhead',
    sourceLabel: 'Private project document · PDF',
    snippet:
      'Quadratic token complexity on high-resolution 3D CT and MRI volumes necessitated patch downsampling, degrading boundary precision on small lesions.',
  },
  {
    id: 3,
    paperTitle: 'Cross-Scanner Generalization of Hybrid UNet-Transformer Models',
    authors: 'E. Alvarez, P. Osei, N. Zhang',
    year: 2024,
    pageNumber: 6,
    section: 'External Validation',
    sourceLabel: 'Institution-shared collection · PDF',
    snippet:
      'Dice similarity dropped between 6.4 and 11.2 points across unseen scanner vendors, highlighting sensitivity to institutional acquisition protocols.',
  },
];

const BENEFITS = [
  'Answers backed by source references.',
  'Multi-document understanding.',
  'Clear evidence and page-level citations.',
];

export function CopilotShowcase() {
  const [activeCitationId, setActiveCitationId] = useState<number>(1);
  const selectedCitation =
    CITATIONS.find((item) => item.id === activeCitationId) ?? CITATIONS[0];

  return (
    <section
      id="copilot"
      className="border-y border-[#E6E1D8] bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative + Benefits */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <SectionHeading
              eyebrow="AI-POWERED RESEARCH"
              title="Your Research Assistant, Grounded in Evidence."
              description="Ask nuanced research questions across your uploaded PDFs and curated project collections. My Research retrieves relevant passages from authorized sources only and links every claim back to verifiable evidence."
            />

            <ul className="mt-8 space-y-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F9EAE7] text-[#D4564D]">
                    <LuCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-medium text-[#172B45]">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Realistic AI Chat Interface Preview */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <div className="rounded-[20px] border border-[#E5E7EB] bg-[#FAF9F6] p-4 shadow-[0_12px_36px_rgba(23,43,69,0.07)] sm:p-6">
              {/* Preview Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D8] pb-4">
                <div className="flex items-center gap-2">
                  <LuSparkles className="h-4 w-4 text-[#D4564D]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#172B45]">
                    Research Copilot
                  </span>
                </div>
                <p className="text-xs text-[#5E6672]">
                  Product preview · Illustrative sample content
                </p>
              </div>

              {/* User Prompt */}
              <div className="mt-5 flex justify-end">
                <div className="max-w-xl rounded-[14px] bg-[#172B45] px-4 py-3.5 text-sm leading-relaxed text-white">
                  What are the common limitations of transformer-based models in medical image
                  segmentation?
                </div>
              </div>

              {/* AI Evidence-Grounded Answer */}
              <div className="mt-4 rounded-[16px] border border-[#E5E7EB] bg-white p-5">
                <p className="text-xs font-medium text-[#5E6672]">
                  Scope: 3 selected project papers · Private library &amp; shared collection
                </p>

                <div className="mt-3 space-y-3 text-sm leading-[1.68] text-[#172B45]">
                  <p>
                    Across the selected studies, three recurring limitations emerge when applying
                    transformer architectures to clinical segmentation:
                  </p>
                  <ul className="space-y-2.5 pl-4 list-disc marker:text-[#D4564D]">
                    <li>
                      <strong className="font-semibold">Small-cohort data hunger:</strong> Pure
                      self-attention models lose accuracy compared with CNN baselines on smaller
                      annotated 3D clinical cohorts{' '}
                      <button
                        type="button"
                        onClick={() => setActiveCitationId(1)}
                        className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          activeCitationId === 1
                            ? 'bg-[#D4564D] text-white'
                            : 'bg-[#F9EAE7] text-[#D4564D] hover:bg-[#D4564D] hover:text-white'
                        }`}
                      >
                        [1]
                      </button>
                      .
                    </li>
                    <li>
                      <strong className="font-semibold">
                        Volumetric memory and boundary loss:
                      </strong>{' '}
                      Quadratic attention cost on high-resolution CT and MRI volumes forces patch
                      downsampling that can blur small lesion boundaries{' '}
                      <button
                        type="button"
                        onClick={() => setActiveCitationId(2)}
                        className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          activeCitationId === 2
                            ? 'bg-[#D4564D] text-white'
                            : 'bg-[#F9EAE7] text-[#D4564D] hover:bg-[#D4564D] hover:text-white'
                        }`}
                      >
                        [2]
                      </button>
                      .
                    </li>
                    <li>
                      <strong className="font-semibold">Cross-scanner domain shift:</strong>{' '}
                      Performance declines noticeably when models are evaluated on scans from
                      unseen hospital hardware protocols{' '}
                      <button
                        type="button"
                        onClick={() => setActiveCitationId(3)}
                        className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          activeCitationId === 3
                            ? 'bg-[#D4564D] text-white'
                            : 'bg-[#F9EAE7] text-[#D4564D] hover:bg-[#D4564D] hover:text-white'
                        }`}
                      >
                        [3]
                      </button>
                      .
                    </li>
                  </ul>
                </div>

                {/* Interactive Source Reference Switcher */}
                <div className="mt-5 border-t border-[#F0EDE7] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#5E6672]">
                      Inspect citation evidence:
                    </span>
                    {CITATIONS.map((citation) => {
                      const isSelected = citation.id === activeCitationId;
                      return (
                        <button
                          key={citation.id}
                          type="button"
                          onClick={() => setActiveCitationId(citation.id)}
                          className={`rounded-[8px] px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4564D] ${
                            isSelected
                              ? 'bg-[#172B45] text-white'
                              : 'bg-[#F0F3F7] text-[#172B45] hover:bg-[#E4E9F0]'
                          }`}
                        >
                          [{citation.id}] Page {citation.pageNumber}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Evidence Snippet */}
                  <div className="mt-3.5 rounded-[12px] bg-[#FAF9F6] p-4 border border-[#E6E1D8]">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#172B45]">
                          {selectedCitation.paperTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5E6672]">
                          {selectedCitation.authors} · {selectedCitation.year} ·{' '}
                          {selectedCitation.sourceLabel}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#D4564D] tabular-nums">
                        <LuFileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Page {selectedCitation.pageNumber} · {selectedCitation.section}
                      </span>
                    </div>
                    <blockquote className="mt-2.5 text-xs leading-relaxed text-[#5E6672] italic">
                      &ldquo;{selectedCitation.snippet}&rdquo;
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
