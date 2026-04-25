import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Moon, X } from 'lucide-react';
import type { Alarm } from '../types';

interface AlarmOverlayProps {
  ringingAlarm: Alarm | null;
  onSnooze: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function AlarmOverlay({ ringingAlarm, onSnooze, onDismiss }: AlarmOverlayProps) {
  if (!ringingAlarm) return null;

  return (
    <AnimatePresence>
      <div id="alarm-overlay" className="fixed inset-0 z-[100] bg-bg-deep flex flex-col items-center justify-center p-8 overflow-hidden">
        {/* Animated Background Pulse */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute w-[800px] h-[800px] bg-accent rounded-full blur-[120px]"
        />

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-sm">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-16 text-accent"
          >
            <div className="w-24 h-24 rounded-full border border-accent/30 flex items-center justify-center shadow-glow">
              <Bell size={48} strokeWidth={1} />
            </div>
          </motion.div>

          <h2 className="text-[140px] font-light tracking-tighter text-white mb-2 tabular-nums leading-none">
            {ringingAlarm.time}
          </h2>
          <p className="text-sm text-accent uppercase tracking-[0.4em] font-bold mb-32 font-serif italic">
            {ringingAlarm.label || 'Wake up call'}
          </p>

          <div className="flex flex-col gap-6 w-full px-4">
            <button
              id="snooze-button"
              onClick={() => onSnooze(ringingAlarm.id)}
              className="bg-white/5 hover:bg-white/10 text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-3 border border-white/5 transition-all active:scale-95 uppercase tracking-widest text-xs"
            >
              <Moon size={20} />
              <span>Snooze</span>
            </button>
            <button
              id="dismiss-button"
              onClick={() => onDismiss(ringingAlarm.id)}
              className="bg-accent text-bg-deep font-bold py-6 rounded-2xl flex items-center justify-center gap-3 shadow-glow transition-all active:scale-95 uppercase tracking-widest text-xs"
            >
              <X size={20} strokeWidth={3} />
              <span>Dismiss</span>
            </button>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
