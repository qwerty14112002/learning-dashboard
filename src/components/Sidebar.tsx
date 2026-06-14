'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  LayoutDashboard, BookOpen, BarChart2,
  Trophy, Settings, ChevronLeft, ChevronRight, GraduationCap,
} from 'lucide-react';

const NAV = [
  { label: 'Dashboard',    icon: LayoutDashboard, href: '/'            },
  { label: 'Courses',      icon: BookOpen,         href: '/courses'    },
  { label: 'Progress',     icon: BarChart2,        href: '/progress'   },
  { label: 'Achievements', icon: Trophy,            href: '/achievements'},
  { label: 'Settings',     icon: Settings,          href: '/settings'  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive]       = useState('/');

  return (
    <>
      {/* ── desktop sidebar ───────────────────────────────────── */}
      <motion.aside
        animate={{ width: collapsed ? 60 : 216 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="hidden lg:flex shrink-0 flex-col h-screen sticky top-0 border-r border-white/[0.05] bg-[#0f0f17] overflow-hidden z-20"
      >
        {/* logo */}
        <div className="flex items-center gap-2.5 px-3.5 py-5 border-b border-white/[0.05]">
          <div className="shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
            <GraduationCap size={14} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                key="logo-text"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16 }}
                className="text-[13px] font-bold text-[#ededf0] font-['Space_Grotesk'] whitespace-nowrap"
              >
                LearnOS
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* nav items */}
        <nav className="flex flex-col gap-0.5 p-2.5 flex-1 pt-3">
          {NAV.map(({ label, icon: Icon, href }) => {
            const isActive = active === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setActive(href)}
                className="relative flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl text-[13px] font-medium transition-colors duration-100 group"
                style={{ color: isActive ? '#ededf0' : '#5a5769' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-pill"
                    className="absolute inset-0 rounded-xl bg-violet-600/[0.14] border border-violet-600/25"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon
                  size={16}
                  className="shrink-0 relative z-10 transition-colors"
                  style={{ color: isActive ? '#a78bfa' : '#5a5769' }}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      key={label}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.14 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand' : 'Collapse'}
          className="m-2.5 flex items-center justify-center h-8 rounded-xl border border-white/[0.06] text-[#5a5769] hover:text-[#ededf0] hover:bg-white/[0.04] transition-colors"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </motion.aside>

      {/* ── mobile bottom nav ─────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 flex justify-around items-center h-14 border-t border-white/[0.06] bg-[#0f0f17]/90 backdrop-blur-xl">
        {NAV.map(({ label, icon: Icon, href }) => {
          const isActive = active === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setActive(href)}
              className="flex flex-col items-center gap-1 py-2 px-3"
            >
              <Icon size={19} style={{ color: isActive ? '#a78bfa' : '#5a5769' }} />
              <span className="text-[10px] font-medium" style={{ color: isActive ? '#a78bfa' : '#5a5769' }}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
