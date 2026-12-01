import type { Transition, Variants } from 'framer-motion';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FAST_TRANSITION: Transition = {
  duration: 0.18,
  ease: EASE_OUT_EXPO,
};

export const SECTION_TRANSITION: Transition = {
  duration: 0.45,
  ease: EASE_OUT_EXPO,
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: 6,
    scale: 0.99,
    transition: { duration: 0.14, ease: 'easeIn' },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SECTION_TRANSITION,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15 as const,
};
