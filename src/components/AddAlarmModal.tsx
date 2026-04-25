import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';
import { Day, DAYS } from '../types';

interface AddAlarmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (time: string, label: string, days: Day[]) => void;
}

export default function AddAlarmModal({ isOpen, onClose, onSave }: AddAlarmModalProps) {
  const [time, setTime] = useState('08:00');
  const [label, setLabel] = useState('');
  const [selectedDays, setSelectedDays] = useState<Day[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  const toggleDay = (day: Day) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(time, label, selectedDays);
    onClose();
    // Default values for next time
    setTime('08:00');
    setLabel('');
    setSelectedDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-bg-deep rounded-t-3xl sm:rounded-3xl p-10 shadow-2xl border border-white/5"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-serif italic text-accent">New Alarm</h3>
              <button onClick={onClose} className="p-2 text-text-dim hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="flex flex-col items-center">
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-transparent text-[100px] font-light tracking-tighter text-white border-none focus:ring-0 cursor-pointer tabular-nums leading-none"
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-text-ghost font-bold">
                  Repeat Schedule
                </label>
                <div className="flex justify-between gap-2">
                  {DAYS.map((day) => {
                    const isSelected = selectedDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-bold transition-all border ${
                          isSelected 
                            ? 'bg-accent/10 text-accent border-accent/30 shadow-glow' 
                            : 'bg-white/5 text-text-dim border-transparent'
                        }`}
                      >
                        {day[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-text-ghost font-bold">
                  Alarm Label
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g., Early Gym"
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-5 text-white placeholder:text-text-ghost focus:outline-none focus:border-accent/30 transition-all font-light"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-bg-deep font-bold py-5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-glow active:scale-95 uppercase tracking-widest text-xs"
              >
                <Check size={16} strokeWidth={3} />
                <span>Save Alarm</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
