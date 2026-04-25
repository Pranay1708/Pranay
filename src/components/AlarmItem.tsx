import React from 'react';
import { motion } from 'motion/react';
import { Trash2 } from 'lucide-react';
import type { Alarm, Day } from '../types';
import { DAYS } from '../types';

export interface AlarmItemProps {
  alarm: Alarm;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function AlarmItem({ 
  alarm, 
  onToggle, 
  onDelete 
}: any) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      id={`alarm-${alarm.id}`}
      className={`group bg-bg-card border border-white/5 p-6 rounded-2xl flex items-center justify-between hover:bg-bg-card-hover transition-all duration-300 ${
        alarm.enabled ? 'opacity-100 shadow-glow' : 'opacity-40'
      }`}
    >
      <div className="flex-1">
        <div className="flex items-baseline gap-2">
          <span id={`alarm-time-${alarm.id}`} className="text-3xl font-light tracking-tight tabular-nums">
            {alarm.time}
            <span className="text-sm text-text-ghost italic font-serif ml-1">
              {parseInt(alarm.time.split(':')[0]) >= 12 ? 'PM' : 'AM'}
            </span>
          </span>
          {alarm.label && (
            <span className="text-[9px] uppercase tracking-widest text-text-dim opacity-70 ml-2">
              {alarm.label}
            </span>
          )}
        </div>
        <div className="flex gap-1 mt-2">
          {DAYS.map((day) => {
            const isSelected = alarm.days.includes(day);
            return (
              <span
                key={day}
                className={`text-[8px] w-4 h-4 flex items-center justify-center rounded-sm font-bold uppercase transition-colors ${
                  isSelected ? 'text-accent' : 'text-text-ghost'
                }`}
              >
                {day[0]}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onDelete(alarm.id)}
          className="p-2 text-text-ghost hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
          title="Delete alarm"
        >
          <Trash2 size={16} />
        </button>
        <button
          id={`toggle-${alarm.id}`}
          onClick={() => onToggle(alarm.id)}
          className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${
            alarm.enabled ? 'bg-accent' : 'bg-white/10'
          }`}
        >
          <motion.div
            animate={{ x: alarm.enabled ? 22 : 2 }}
            className="absolute top-0.5 left-0 w-4 h-4 bg-white rounded-full shadow-lg"
          />
        </button>
      </div>
    </motion.div>
  );
}
