"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface AnimatedRevealProps {
  children: React.ReactNode;
  /** Stagger delay in seconds, useful for sequential lists (cards, timeline entries) */
  delay?: number;
  className?: string;
  as?: "div" | "li";
}

const variants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

/**
 * Every scroll-triggered reveal in the app goes through this one
 * component. It's the only place `useReducedMotion` is checked, so
 * individual sections never have to remember to guard their own
 * animations — when motion is reduced, content simply appears with
 * no transform/opacity delay.
 */
export function AnimatedReveal({
  children,
  delay = 0,
  className,
  as = "div",
}: AnimatedRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </Component>
  );
}
