'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex h-screen items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="flex flex-col items-center gap-5 text-center max-w-xs"
      >
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <AlertTriangle size={22} className="text-rose-400" />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-[#ededf0] font-['Space_Grotesk']">
            Couldn't load dashboard
          </h2>
          <p className="text-sm text-[#5a5769]">
            Database connection failed. Check your Supabase environment variables.
          </p>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-400 text-sm font-medium hover:bg-violet-500/20 transition-colors"
        >
          <RotateCcw size={13} />
          Try again
        </button>
      </motion.div>
    </div>
  );
}
