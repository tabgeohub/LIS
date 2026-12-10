/**
 * Shared Framer Motion presets — LIS-iOS calm timing (~280ms).
 * Prefer fade/slide over springy scale bounce.
 */

export const LIS_MOTION_DURATION = 0.28;
export const LIS_MOTION_DURATION_FAST = 0.2;

/** Default ease: purposeful, not springy. */
export const lisEase = [0.4, 0, 0.2, 1] as const;

export const lisFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: LIS_MOTION_DURATION, ease: lisEase },
};

export const lisFadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 6 },
  transition: { duration: LIS_MOTION_DURATION, ease: lisEase },
};

export const lisFadeDown = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: LIS_MOTION_DURATION, ease: lisEase },
};

export const lisFadeRight = {
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 12 },
  transition: { duration: LIS_MOTION_DURATION, ease: lisEase },
};

export const lisTransition = {
  duration: LIS_MOTION_DURATION,
  ease: lisEase,
};

export const lisTransitionFast = {
  duration: LIS_MOTION_DURATION_FAST,
  ease: lisEase,
};
