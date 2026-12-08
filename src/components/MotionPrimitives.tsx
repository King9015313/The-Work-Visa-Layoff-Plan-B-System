import { ReactNode } from 'react';
import { motion } from 'motion/react';

export const EASE_OUT_EXEC = [0.22, 1, 0.36, 1] as const;

export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.12 as const,
};

type SlideDirection = 'up' | 'left' | 'right' | 'none';

interface SlideInProps {
  children: ReactNode;
  direction?: SlideDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

function getOffset(direction: SlideDirection, distance: number) {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'left':
      return { x: -distance, y: 0 };
    case 'right':
      return { x: distance, y: 0 };
    case 'none':
      return { x: 0, y: 0 };
  }
}

export function SlideIn({
  children,
  direction = 'up',
  distance = 16,
  delay = 0,
  duration = 0.5,
  className = '',
  immediate = false,
}: SlideInProps) {
  const offset = getOffset(direction, distance);

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, x: offset.x, y: offset.y }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: EASE_OUT_EXEC }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT_EXEC }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({ children, className = '', delay = 0 }: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXEC }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.07,
  immediate = false,
}: StaggerGroupProps) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  direction?: SlideDirection;
}

export function StaggerItem({
  children,
  className = '',
  distance = 14,
  direction = 'up',
}: StaggerItemProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.45, ease: EASE_OUT_EXEC },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
