import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.2, 0, 0, 1] as const } },
};

const instant = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
};

type MotionStaggerProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul';
};

export function MotionStagger({ children, className, as = 'div' }: MotionStaggerProps) {
  const reduce = useReducedMotion();
  const Component = as === 'ul' ? motion.ul : motion.div;
  return (
    <Component
      className={className}
      variants={reduce ? instant : container}
      initial="hidden"
      animate="show"
    >
      {children}
    </Component>
  );
}

type MotionStaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
};

export function MotionStaggerItem({ children, className, as = 'div' }: MotionStaggerItemProps) {
  const reduce = useReducedMotion();
  const Component = as === 'li' ? motion.li : motion.div;
  return (
    <Component variants={reduce ? instant : item} className={className}>
      {children}
    </Component>
  );
}
