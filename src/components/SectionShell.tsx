import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type SectionShellProps = {
  title: string;
  children: ReactNode;
};

export function SectionShell({
  title,
  children,
}: SectionShellProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12">
      <header className="mb-10 md:mb-12">
        <div className="text-center">
          <motion.h1
            className="text-4xl font-bold tracking-tight text-m3-on-surface sm:text-5xl"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.3 }}
          >
            {title}
          </motion.h1>
        </div>
      </header>

      {children}
    </div>
  );
}
