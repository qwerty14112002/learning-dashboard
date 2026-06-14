'use client';

import { motion } from 'framer-motion';
import type { Course } from '@/types';
import HeroTile from './HeroTile';
import CourseTile from './CourseTile';
import ActivityTile from './ActivityTile';

interface Props {
  courses: Course[];
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const tile = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 260, damping: 22 },
  },
};

export default function BentoGrid({ courses }: Props) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 auto-rows-[minmax(130px,auto)]"
    >
      {/* hero — 2 cols */}
      <motion.div variants={tile} className="col-span-1 md:col-span-2">
        <HeroTile name="Soniya" streak={9} />
      </motion.div>

      {/* courses */}
      {courses.map((c) => (
        <motion.div key={c.id} variants={tile}>
          <CourseTile course={c} />
        </motion.div>
      ))}

      {/* activity — 2 cols */}
      <motion.div variants={tile} className="col-span-1 md:col-span-2">
        <ActivityTile />
      </motion.div>
    </motion.div>
  );
}
