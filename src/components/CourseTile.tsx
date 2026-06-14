'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import AnimatedProgressBar from './AnimatedProgressBar';
import type { Course } from '@/types';

// four distinct accent palettes
const PALETTES = [
  { icon: 'text-violet-400', glow: 'rgba(109,40,217,0.2)', bar: '#7c3aed', ring: 'rgba(109,40,217,0.4)' },
  { icon: 'text-cyan-400',   glow: 'rgba(6,182,212,0.15)',  bar: '#06b6d4', ring: 'rgba(6,182,212,0.4)'   },
  { icon: 'text-emerald-400',glow: 'rgba(16,185,129,0.15)', bar: '#10b981', ring: 'rgba(16,185,129,0.4)'  },
  { icon: 'text-amber-400',  glow: 'rgba(245,158,11,0.15)', bar: '#f59e0b', ring: 'rgba(245,158,11,0.4)'  },
];

interface Props {
  course: Course;
}

export default function CourseTile({ course }: Props) {
  const palette = PALETTES[course.title.charCodeAt(0) % PALETTES.length];
  const Icon = (Icons as unknown as Record<string, React.ElementType>)[course.icon_name] ?? Icons.BookOpen;

  return (
    <motion.article
      className="grain relative rounded-2xl border border-white/[0.06] bg-[#0f0f17] overflow-hidden min-h-[155px] cursor-pointer"
      whileHover={{ scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* per-card colour wash */}
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(ellipse 70% 80% at 0% 0%, ${palette.glow}, transparent)` }}
      />

      {/* hover ring */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ boxShadow: `inset 0 0 0 1px ${palette.ring}` }}
        transition={{ duration: 0.15 }}
      />

      <div className="above-grain p-5 flex flex-col justify-between h-full gap-4">
        {/* top row */}
        <div className="flex items-start justify-between gap-2">
          <div className={`p-2 rounded-lg bg-white/[0.05] ${palette.icon}`}>
            <Icon size={16} />
          </div>
          <span className="text-[11px] font-mono text-[#5a5769] mt-0.5">{course.progress}%</span>
        </div>

        {/* bottom section */}
        <div className="flex flex-col gap-2.5">
          <h2 className="text-[13px] font-semibold leading-snug text-[#ededf0] font-['Space_Grotesk']">
            {course.title}
          </h2>
          <AnimatedProgressBar value={course.progress} color={palette.bar} />
        </div>
      </div>
    </motion.article>
  );
}
