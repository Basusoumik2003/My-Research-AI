import { motion } from 'framer-motion';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { fadeUpVariants, VIEWPORT_ONCE } from '@/theme/motion';

export function FinalCTA() {
  const handleExplorePlatform = () => {
    const el = document.getElementById('platform');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-[#FAF9F6] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="rounded-[22px] border border-[#E6E1D8] bg-white px-6 py-10 text-center shadow-[0_12px_36px_rgba(23,43,69,0.06)] sm:px-10 sm:py-12"
        >
          <h2 className="font-editorial mx-auto max-w-3xl text-3xl font-semibold leading-[1.14] tracking-[-0.015em] text-[#172B45] sm:text-5xl [text-wrap:balance]">
            Your Next Research Breakthrough Starts Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5E6672] sm:text-[18px]">
            Bring your research papers, questions and ideas into one intelligent workspace.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" to="/get-started">
              <span>Get Started</span>
              <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="lg" onClick={handleExplorePlatform}>
              <span>Explore Platform</span>
              <LuArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
