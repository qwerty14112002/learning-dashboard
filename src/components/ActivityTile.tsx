'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

function buildGrid(weeks = 14, days = 7) {
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const v = (w * 7 + d * 3 + 5) % 17;
      if (v < 4) return 0;
      if (v < 8) return 1;
      if (v < 12) return 2;
      if (v < 15) return 3;
      return 4;
    })
  );
}

const shades = [
  'bg-white/[0.04]',
  'bg-violet-900/50',
  'bg-violet-700/55',
  'bg-violet-500/65',
  'bg-violet-400/90',
];

export default function ActivityTile() {
  const grid = buildGrid();

  return (
    <motion.article
      className="grain relative col-span-1 md:col-span-2 rounded-2xl border border-white/[0.06] bg-[#0f0f17] overflow-hidden min-h-[155px]"
      whileHover={{ scale: 1.007 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_5%_90%,rgba(109,40,217,0.1),transparent)]" />

      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ boxShadow: 'inset 0 0 0 1px rgba(109,40,217,0.35)' }}
        transition={{ duration: 0.18 }}
      />

      <div className="above-grain p-5 md:p-6 flex flex-col gap-4">
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-violet-400" />
            <h2 className="text-[13px] font-semibold text-[#ededf0] font-['Space_Grotesk']">
              Activity
            </h2>
          </div>
          <span className="text-[11px] text-[#5a5769]">Last 14 weeks</span>
        </div>

        {/* contribution grid */}
        <div className="flex gap-[4px] overflow-x-auto">
          {grid.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[4px]">
              {week.map((val, di) => (
                <motion.div
                  key={di}
                  className={`w-[11px] h-[11px] rounded-[3px] shrink-0 ${shades[val]}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.003,
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* legend */}
        <div className="flex items-center gap-1.5 text-[11px] text-[#5a5769]">
          <span>Less</span>
          {shades.map((s, i) => (
            <div key={i} className={`w-[10px] h-[10px] rounded-[2px] ${s}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </motion.article>
  );
}
