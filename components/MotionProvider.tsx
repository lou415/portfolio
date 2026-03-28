"use client";

import { MotionConfig } from "framer-motion";

/**
 * Wraps the app in Framer Motion's MotionConfig with reducedMotion="user".
 * When the user has prefers-reduced-motion enabled, all motion values
 * instantly snap to their final state (duration → 0, delay → 0).
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
