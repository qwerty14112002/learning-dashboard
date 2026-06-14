'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

interface Props {
  value: number;
  color: string;
}

export default function AnimatedProgressBar({ value, color }: Props) {
  const count = useMotionValue(0);
  const width = useTransform(count, [0, 100], ['0%', '100%']);

  useEffect(() => {
    const ctrl = animate(count, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.4,
    });
    return ctrl.stop;
  }, [value, count]);

  return (
    <div className="w-full h-[5px] rounded-full bg-white/[0.06] overflow-hidden">
      <motion.div
        style={{ width, backgroundColor: color }}
        className="h-full rounded-full"
      />
    </div>
  );
}
