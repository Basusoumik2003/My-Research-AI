import { motion } from 'framer-motion';
import { LuArrowUpRight, LuBuilding2, LuCheck, LuLock, LuShield, LuUsers } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, VIEWPORT_ONCE } from '@/theme/motion';

const INSTITUTION_CAPABILITIES = [
  'Shared research workspaces.',
  'Team collaboration.',
  'Private institutional knowledge bases.',
  'Role-based access.',
  'Usage and administration controls.',
];

const GOVERNANCE_LAYERS = [
  {
    icon: LuBuilding2,
    title: 'Departments & Research Groups',
    description:
      'Mirror university and laboratory structures with dedicated collections and project spaces.',
  },
  {
    icon: LuLock,
    title: 'Private by Default',
    description:
      'Personal projects remain private unless explicitly shared through membership or institutional policy.',
  },
  {
    icon: LuShield,
    title: 'Scoped Access & Auditability',
    description:
      'Role-based permissions and aggregated usage reporting without exposing private research drafts.',
  },
  {
    icon: LuUsers,
    title: 'Collaborative Supervision',
    description:
      'Invite co-authors, supervisors, and reviewers with project-scoped viewer, editor, or reviewer roles.',
  },
];

export function InstitutionSection() {
  return (
    <section
      id="institutions"
      className="border-y border-[#E6E1D8] bg-[#F0EDE7] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="FOR UNIVERSITIES & RESEARCH ORGANIZATIONS"
              title="Bring My Research to Your Institution"
              description="Give research teams, departments and academic communities a shared workspace for discovering, organizing and analyzing knowledge."
            />

            <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {INSTITUTION_CAPABILITIES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#D4564D] border border-[#E6E1D8]">
                    <LuCheck className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#172B45]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button variant="primary" size="lg" to="/contact?topic=institutional">
                <span>Explore Institutional Solutions</span>
                <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Structured Governance Architecture Grid */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {GOVERNANCE_LAYERS.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-[16px] border border-[#E2DDD3] bg-white p-6 shadow-[0_4px_16px_rgba(23,43,69,0.04)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F0F3F7] text-[#172B45]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[#172B45]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E6672]">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
