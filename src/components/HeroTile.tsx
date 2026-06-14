'use client';

import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';

interface Props {
  name?: string;
  streak?: number;
}

export default function HeroTile({ name = 'Alex', streak = 9 }: Props) {
  return (
    <motion.article
      className="grain relative rounded-2xl border border-white/[0.07] bg-[#0f0f17] overflow-hidden min-h-[200px]"
      whileHover={{ scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* bg gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_10%_20%,rgba(109,40,217,0.16),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_90%_80%,rgba(6,182,212,0.08),transparent)]" />

      {/* hover ring */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ boxShadow: 'inset 0 0 0 1px rgba(109,40,217,0.45)' }}
        transition={{ duration: 0.18 }}
      />

      <div className="above-grain p-6 md:p-8 flex flex-col justify-between h-full gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#5a5769] font-['Space_Grotesk']">
            Student Portal
          </span>
          <h1 className="text-[2rem] md:text-[2.4rem] font-semibold leading-tight tracking-tight font-['Space_Grotesk']">
            Welcome back,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400">
              {name}
            </span>
          </h1>
          <p className="text-sm text-[#5a5769] max-w-sm mt-0.5">
            3 lessons queued for today. You're on a roll — keep it going.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3.5 py-2">
            <Flame size={14} className="text-orange-400 shrink-0" />
            <span className="text-[13px] font-medium text-[#ededf0]">{streak}-day streak</span>
          </div>
          <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3.5 py-2">
            <Zap size={14} className="text-yellow-400 shrink-0" />
            <span className="text-[13px] font-medium text-[#ededf0]">Level 7</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
