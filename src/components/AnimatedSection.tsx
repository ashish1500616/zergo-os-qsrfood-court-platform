"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  as?: "section" | "div";
  className?: string;
  delay?: number;
  id?: string;
  stagger?: boolean;
}

const softEase = [0.16, 1, 0.3, 1] as const;
const sectionTransition = {
  duration: 0.8,
  ease: softEase,
  staggerChildren: 0.08,
};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 42, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: sectionTransition,
  },
};

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: softEase },
  },
};

export default function AnimatedSection({
  as = "section",
  children,
  className,
  delay = 0,
  stagger = false,
  ...props
}: AnimatedSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = as === "div" ? motion.div : motion.section;

  if (prefersReducedMotion) {
    const StaticComponent = as;
    return (
      <StaticComponent className={className} {...props}>
        {children}
      </StaticComponent>
    );
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={
        stagger
          ? sectionVariants
          : {
              hidden: sectionVariants.hidden,
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { ...sectionTransition, delay },
              },
            }
      }
      {...props}
    >
      {children}
    </Component>
  );
}
