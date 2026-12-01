import { motion } from 'framer-motion';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { EASE_OUT_EXPO, fadeUpVariants, staggerContainerVariants } from '@/theme/motion';

export function HeroSection() {
  const handleScrollToPlatform = () => {
    const el = document.getElementById('platform');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-x-clip pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column: Editorial Headline + Value Prop + CTAs */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.h1
              variants={fadeUpVariants}
              className="font-editorial text-[38px] font-semibold leading-[1.09] tracking-[-0.015em] text-[#172B45] sm:text-[50px] lg:text-[54px] xl:text-[62px] [text-wrap:balance]"
            >
              Research Smarter.
              <br />
              Discover{' '}
              <span className="relative inline-block">
                <span className="relative z-10">What Matters.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 20"
                  fill="none"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full text-[#D4564D]"
                >
                  <path
                    d="M3 13.5C68 5.2 184 3.5 276 11.2"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38 17.5C110 11.5 198 11.2 262 15.8"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-7 max-w-xl text-base leading-[1.68] text-[#5E6672] sm:text-[18px]"
            >
              One intelligent workspace to discover academic research, understand complex papers,
              connect ideas, and accelerate your research journey.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button variant="primary" size="lg" to="/get-started">
                <span>Start Researching</span>
                <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" onClick={handleScrollToPlatform}>
                <span>Explore Platform</span>
                <LuArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="mt-6 text-sm text-[#5E6672]"
            >
              Built for students, researchers, professors and institutions.
            </motion.p>
          </motion.div>

          {/* Right Column: Graduate Scholar Illustration */}
          <motion.div
            id="hero-preview"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <img
              src="/assets/hero-graduate-illustration.png"
              alt="Graduate scholar studying open research books"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[440px] object-contain sm:max-w-[520px] lg:max-w-[580px] select-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
