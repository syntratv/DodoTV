'use client';

import { LazyMotion, domAnimation, m } from 'framer-motion';
import { ReactNode } from 'react';

// `m` with `domAnimation` ships only the features these use (no drag or layout
// animation code), which is smaller than the full `motion` component.
export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

export function FadeInStagger({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
          hidden: {},
        }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

export function FadeInItem({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } }
        }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}