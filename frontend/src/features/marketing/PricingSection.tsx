import { motion } from 'framer-motion';
import { LuArrowUpRight, LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, staggerContainerVariants, VIEWPORT_ONCE } from '@/theme/motion';

const WORKSPACE_TIERS = [
  {
    name: 'Individual Scholar',
    audience: 'For students, PhD candidates, and independent researchers',
    highlights: [
      'Personal research workspace and project libraries',
      'External academic discovery across scholarly sources',
      'Private PDF and DOCX ingestion with cited Copilot answers',
      'BibTeX and RIS citation exports',
    ],
    ctaLabel: 'Start Researching',
    ctaTo: '/get-started',
    featured: false,
  },
  {
    name: 'Research Group',
    audience: 'For laboratories, thesis advisors, and collaborative teams',
    highlights: [
      'Shared project collections with explicit member roles',
      'Collaborative literature review matrices and verification',
      'Multi-document evidence comparison across team corpora',
      'Consolidated group usage visibility',
    ],
    ctaLabel: 'Get Started',
    ctaTo: '/get-started?plan=group',
    featured: true,
  },
  {
    name: 'University & Institution',
    audience: 'For departments, faculties, and research organizations',
    highlights: [
      'Department and research group workspace hierarchy',
      'Private institutional libraries and retention policies',
      'SSO integration readiness and role-based administration',
      'Aggregated usage reporting and audit controls',
    ],
    ctaLabel: 'Contact Institutional Team',
    ctaTo: '/contact?topic=institutional',
    featured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="WORKSPACE PLANS"
          title="Flexible Plans for Scholars and Institutions"
          description="Choose a workspace model designed around individual scholarship, collaborative labs, or university-wide deployment."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-3"
        >
          {WORKSPACE_TIERS.map((tier) => (
            <motion.div
              key={tier.name}
              variants={fadeUpVariants}
              className={`flex flex-col justify-between rounded-[16px] border p-7 ${
                tier.featured
                  ? 'border-[#D4564D]/45 bg-[#FAF9F6] shadow-[0_12px_32px_rgba(23,43,69,0.07)]'
                  : 'border-[#E5E7EB] bg-white'
              }`}
            >
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#172B45]">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E6672]">{tier.audience}</p>

                <ul className="mt-6 space-y-3 border-t border-[#E6E1D8] pt-6">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#172B45]">
                      <LuCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D4564D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={tier.featured ? 'primary' : 'secondary'}
                  size="md"
                  to={tier.ctaTo}
                  className="w-full"
                >
                  <span>{tier.ctaLabel}</span>
                  <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
