import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LuArrowRight, LuArrowUpRight, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUpVariants, VIEWPORT_ONCE } from '@/theme/motion';

interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusAreas: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'discipline-cs-ai',
    index: '01',
    title: 'Computer Science & AI',
    summary:
      'Analyze machine learning benchmarks, systems architectures, and NLP papers with traceable citations.',
    focusAreas: 'Deep Learning · Systems & Security · Retrieval & NLP',
    imageSrc: '/assets/disciplines/computer-science-ai.jpg',
    imageAlt: 'Computer science researcher analyzing code and machine learning systems at a workstation',
    objectPosition: 'object-center',
  },
  {
    id: 'discipline-medicine',
    index: '02',
    title: 'Medicine & Life Sciences',
    summary:
      'Synthesize clinical trials, biomedical protocols, and laboratory findings across curated literature.',
    focusAreas: 'Clinical Evidence · Molecular Biology · Public Health',
    imageSrc: '/assets/disciplines/medicine-life-sciences.jpg',
    imageAlt: 'Biomedical researcher examining samples with a microscope in a laboratory',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'discipline-engineering',
    index: '03',
    title: 'Engineering & Robotics',
    summary:
      'Compare experimental setups, mechanical specifications, and control methodologies across studies.',
    focusAreas: 'Autonomous Systems · Materials Science · Applied Mechanics',
    imageSrc: '/assets/disciplines/engineering-robotics.jpg',
    imageAlt: 'Engineering researcher testing a mechanical prototype at a workbench',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'discipline-business',
    index: '04',
    title: 'Business, Economics & Policy',
    summary:
      'Connect empirical market studies, organizational research, and regulatory evidence in one corpus.',
    focusAreas: 'Strategy & Management · Econometrics · Public Policy',
    imageSrc: '/assets/disciplines/business-economics.jpg',
    imageAlt: 'Research strategist reviewing business and economic frameworks during a briefing',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'discipline-agriculture',
    index: '05',
    title: 'Agriculture & Sustainability',
    summary:
      'Track agronomy trials, controlled-environment studies, and resilient food-system research.',
    focusAreas: 'Precision Agronomy · Crop Science · Sustainable Systems',
    imageSrc: '/assets/disciplines/agriculture-sustainability.jpg',
    imageAlt: 'Agricultural engineers monitoring crop health inside a research greenhouse',
    objectPosition: 'object-[center_25%]',
  },
  {
    id: 'discipline-environment',
    index: '06',
    title: 'Environmental & Earth Sciences',
    summary:
      'Bring together field observations, ecological surveys, and climate datasets with grounded notes.',
    focusAreas: 'Field Ecology · Hydrology & Climate · Conservation',
    imageSrc: '/assets/disciplines/environmental-sciences.jpg',
    imageAlt: 'Environmental science students conducting field research and ecological measurements outdoors',
    objectPosition: 'object-[center_25%]',
  },
];

// Duplicate items once for a seamless infinite auto-scrolling track
const LOOPED_DISCIPLINES = [...DISCIPLINES, ...DISCIPLINES];
const AUTO_SCROLL_PX_PER_SEC = 48;

export function DisciplinesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetCardRefs = useRef<(HTMLElement | null)[]>([]);
  const isPausedRef = useRef(false);
  const manualPauseUntilRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);

  const getHalfWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return track.scrollWidth / 2;
  }, []);

  const syncActiveIndex = useCallback(() => {
    const track = trackRef.current;
    const halfWidth = getHalfWidth();
    if (!track || halfWidth <= 0) return;

    const normalizedScroll = ((track.scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const stepWidth = halfWidth / DISCIPLINES.length;
    if (stepWidth <= 0) return;

    const idx = Math.round(normalizedScroll / stepWidth) % DISCIPLINES.length;
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  }, [getHalfWidth]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      const halfWidth = getHalfWidth();
      if (!track || halfWidth <= 0) return;

      const bounded = ((targetIndex % DISCIPLINES.length) + DISCIPLINES.length) % DISCIPLINES.length;
      const stepWidth = halfWidth / DISCIPLINES.length;
      const targetLeft = bounded * stepWidth;

      manualPauseUntilRef.current = performance.now() + 700;
      track.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(bounded);
    },
    [getHalfWidth],
  );

  const stepByOne = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      const halfWidth = getHalfWidth();
      if (!track || halfWidth <= 0) return;

      const stepWidth = halfWidth / DISCIPLINES.length;

      // Wrap cleanly before stepping backward past zero
      if (direction === -1 && track.scrollLeft < stepWidth * 0.5) {
        track.scrollLeft += halfWidth;
      } else if (direction === 1 && track.scrollLeft >= halfWidth) {
        track.scrollLeft -= halfWidth;
      }

      manualPauseUntilRef.current = performance.now() + 650;
      track.scrollBy({
        left: direction * stepWidth,
        behavior: 'smooth',
      });
    },
    [getHalfWidth],
  );

  // Continuous smooth auto-scroll with seamless infinite looping
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const deltaMs = Math.min(now - lastTime, 64);
      lastTime = now;

      if (!isPausedRef.current && now >= manualPauseUntilRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          carry += (AUTO_SCROLL_PX_PER_SEC * deltaMs) / 1000;
          const pixelsToMove = Math.floor(carry);
          if (pixelsToMove >= 1) {
            carry -= pixelsToMove;
            track.scrollLeft += pixelsToMove;
            if (track.scrollLeft >= halfWidth) {
              track.scrollLeft -= halfWidth;
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Keep counter & indicator dots synchronized during both auto and manual scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => syncActiveIndex();
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [syncActiveIndex]);

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="border-b border-[#E6E1D8] bg-[#F4F1EB] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div id="disciplines-heading">
            <SectionHeading
              eyebrow="Research Disciplines"
              title="Built for Research Across Every Field"
              description="From laboratory sciences and engineering to economics and field ecology, My Research adapts to the literature, terminology, and evidence standards of your domain."
            />
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-start lg:pb-1">
            <span
              className="text-sm font-medium tracking-[0.08em] text-[#172B45] tabular-nums"
              aria-live="polite"
            >
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="mx-1.5 text-[#5E6672]/50">/</span>
              <span className="text-[#5E6672]">
                {String(DISCIPLINES.length).padStart(2, '0')}
              </span>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepByOne(-1)}
                aria-label="Previous research discipline"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D2C7] bg-white text-[#172B45] transition-colors duration-200 hover:border-[#D4564D] hover:bg-[#D4564D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] cursor-pointer"
              >
                <LuChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepByOne(1)}
                aria-label="Next research discipline"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D2C7] bg-white text-[#172B45] transition-colors duration-200 hover:border-[#D4564D] hover:bg-[#D4564D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] cursor-pointer"
              >
                <LuChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-7 sm:mt-8"
        >
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Research disciplines supported on My Research"
            tabIndex={0}
            onMouseEnter={() => {
              isPausedRef.current = true;
            }}
            onMouseLeave={() => {
              isPausedRef.current = false;
            }}
            onFocusCapture={() => {
              isPausedRef.current = true;
            }}
            onBlurCapture={() => {
              isPausedRef.current = false;
            }}
            onTouchStart={() => {
              isPausedRef.current = true;
            }}
            onTouchEnd={() => {
              manualPauseUntilRef.current = performance.now() + 1800;
              isPausedRef.current = false;
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                stepByOne(1);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                stepByOne(-1);
              }
            }}
            className="flex gap-5 overflow-x-auto pb-3 pt-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4564D] rounded-[20px]"
          >
            {LOOPED_DISCIPLINES.map((discipline, idx) => {
              const isClone = idx >= DISCIPLINES.length;
              const cardKey = `${discipline.id}-${isClone ? 'loop' : 'primary'}`;
              const isTouchExpanded = activeCardKey === cardKey;

              return (
                <article
                  key={cardKey}
                  id={isClone ? undefined : discipline.id}
                  aria-hidden={isClone ? true : undefined}
                  ref={(element) => {
                    if (!isClone) {
                      firstSetCardRefs.current[idx] = element;
                    }
                  }}
                  onClick={() =>
                    setActiveCardKey((prev) => (prev === cardKey ? null : cardKey))
                  }
                  className="group relative aspect-[4/5] w-[82%] shrink-0 overflow-hidden rounded-[20px] border border-[#172B45]/10 bg-[#172B45] shadow-[0_12px_30px_rgba(23,43,69,0.08)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(23,43,69,0.2)] sm:w-[45%] lg:w-[30.5%] xl:w-[27.5%]"
                >
                  <img
                    src={discipline.imageSrc}
                    alt={isClone ? '' : discipline.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${discipline.objectPosition} transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.09] group-focus-within:scale-[1.09] ${
                      isTouchExpanded ? 'scale-[1.06]' : ''
                    }`}
                  />

                  {/* Subtle top gradient for crisp index legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#172B45]/60 via-[#172B45]/20 to-transparent transition-opacity duration-500"
                  />

                  {/* Base bottom scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172B45]/95 via-[#172B45]/45 to-transparent transition-opacity duration-500"
                  />

                  {/* Hover deep-navy editorial overlay */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172B45]/98 via-[#172B45]/75 to-[#172B45]/20 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 ${
                      isTouchExpanded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Top editorial index and corner action icon */}
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold tracking-[0.16em] text-white/95 tabular-nums">
                        {discipline.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-[2px] bg-[#D4564D] transition-all duration-500 ease-out group-hover:w-10 group-focus-within:w-10 ${
                          isTouchExpanded ? 'w-10' : 'w-5'
                        }`}
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#172B45]/35 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[#D4564D] group-hover:bg-[#D4564D] group-focus-within:border-[#D4564D] group-focus-within:bg-[#D4564D] ${
                        isTouchExpanded ? 'border-[#D4564D] bg-[#D4564D]' : ''
                      }`}
                    >
                      <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Bottom editorial copy & hover reveal */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-focus-within:-translate-y-1">
                      <h3 className="font-editorial text-2xl font-semibold leading-[1.2] text-white sm:text-[26px]">
                        {discipline.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                        {discipline.summary}
                      </p>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 ${
                          isTouchExpanded
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="mt-4 border-t border-white/20 pt-3.5">
                            <p className="text-[11px] font-semibold tracking-[0.11em] uppercase text-[#F7B8AE]">
                              {discipline.focusAreas}
                            </p>
                            <Link
                              to="/get-started"
                              tabIndex={isClone ? -1 : undefined}
                              onClick={(event) => event.stopPropagation()}
                              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#F7B8AE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded"
                            >
                              <span>Start researching in this field</span>
                              <LuArrowRight
                                className="h-4 w-4 text-[#D4564D] transition-transform duration-300 group-hover:translate-x-1"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom coral accent sweep */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#D4564D] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-within:scale-x-100 ${
                      isTouchExpanded ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </article>
              );
            })}
          </div>

          {/* Interactive slide progress indicators */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose a research discipline slide"
            >
              {DISCIPLINES.map((discipline, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={discipline.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${discipline.title}`}
                    onClick={() => scrollToIndex(idx)}
                    className="group/dot flex h-8 items-center py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4564D] rounded cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-9 bg-[#D4564D]'
                          : 'w-4 bg-[#172B45]/20 group-hover/dot:bg-[#172B45]/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="hidden text-xs font-medium tracking-[0.04em] text-[#5E6672] sm:block">
              Auto-scrolling · Hover any field to pause and explore
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
