"use client";

import { MotionConfig } from "motion/react";
import { PropsWithChildren } from "react";

/** Makes every `motion` animation respect the user's reduced-motion setting. */
export default function MotionProvider({ children }: PropsWithChildren) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
