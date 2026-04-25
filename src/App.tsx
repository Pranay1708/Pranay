import React, { useState, useEffect, useCallback } from 'react';
import { Plus, LayoutGrid, Bell, Settings, Clock as ClockIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { format } from 'date-fns';
import type { Alarm, Day } from './types';
import Clock from './components/Clock';
import AlarmItem from './components/AlarmItem';
import AddAlarmModal from './components/AddAlarmModal';
import AlarmOverlay from './components/AlarmOverlay';

const STORAGE_KEY = 'aura_alarms_v1';

const getDayName = (date: Date): Day => {
  const dayNames: Day[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return dayNames[date.getDay()];
};

export default function App() {
  const [alarms, setAlarms] = useState<Alarm[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ringingAlarmId, setRingingAlarmId] = useState<string | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms));
  }, [alarms]);

  // Alarm Check Logic
  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date();
      const currentTime = format(now, 'HH:mm');
      const currentDay = getDayName(now);

      const activeAlarm = alarms.find(alarm => {
        if (!alarm.enabled) return false;
        const timeMatch = alarm.time === currentTime;
        const dayMatch = alarm.days.length === 0 || alarm.days.includes(currentDay);
        return timeMatch && dayMatch;
      });

      if (activeAlarm && !ringingAlarmId) {
        setRingingAlarmId(activeAlarm.id);
        if ('vibrate' in navigator) {
          navigator.vibrate([500, 200, 500, 200, 500]);
        }
      }
    };

    const interval = setInterval(checkAlarms, 1000);
    return () => clearInterval(interval);
  }, [alarms, ringingAlarmId]);

  const addAlarm = (time: string, label: string, days: Day[]) => {
    const newAlarm: Alarm = {
      id: crypto.randomUUID(),
      time,
      label,
      days,
      enabled: true,
    };
    setAlarms(prev => [...prev, newAlarm].sort((a, b) => a.time.localeCompare(b.time)));
  };

  const deleteAlarm = (id: string) => {
    setAlarms(prev => prev.filter(a => a.id !== id));
  };

  const toggleAlarm = (id: string) => {
    setAlarms(prev => prev.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a));
  };

  const dismissAlarm = useCallback((id: string) => {
    setRingingAlarmId(null);
    const alarm = alarms.find(a => a.id === id);
    if (alarm && alarm.days.length === 0) {
      toggleAlarm(id);
    }
  }, [alarms]);

  const snoozeAlarm = (id: string) => {
    setRingingAlarmId(null);
    console.log(`Snoozed alarm ${id} for 5 minutes`);
  };

  const ringingAlarm = alarms.find(a => a.id === ringingAlarmId) || null;

  return (
    <div id="app-viewport" className="h-screen w-screen flex bg-bg-main text-text-primary overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-24 border-r border-white/5 flex flex-col items-center py-10 space-y-12 bg-bg-deep hidden lg:flex">
        <div className="w-10 h-10 rounded-full border border-accent flex items-center justify-center text-accent shadow-glow">
          <ClockIcon size={20} />
        </div>
        <nav className="flex flex-col space-y-10 text-text-dim">
          <div className="hover:text-white cursor-pointer transition-colors active:text-accent">
            <LayoutGrid size={24} />
          </div>
          <div className="text-accent cursor-pointer">
            <Bell size={24} />
          </div>
          <div className="hover:text-white cursor-pointer transition-colors">
            <Settings size={24} />
          </div>
        </nav>
        <div className="mt-auto pb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent to-[#E2C68E] opacity-50 shadow-glow"></div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-24 flex items-center justify-between px-12 border-b border-white/5 shrink-0">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.3em] text-text-ghost font-semibold">Current Status</span>
            <h2 className="font-serif italic text-lg text-accent">Evening Focus Active</h2>
          </div>
          <div className="flex items-center space-x-6">
            <button 
              id="add-alarm-trigger"
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2 rounded-full border border-white/10 text-xs tracking-widest uppercase hover:bg-white/5 transition-all text-text-dim hover:text-white active:scale-95"
            >
              Add Alarm
            </button>
            <div className="h-10 w-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-text-dim">
              <Settings size={16} />
            </div>
          </div>
        </header>

        <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-12 overflow-y-auto no-scrollbar">
          {/* Left Column: Clock and Next Alarm */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 flex flex-col justify-center mb-12">
              <Clock />
              <p className="mt-12 text-text-dim max-w-sm font-light leading-relaxed">
                Your next alarm is active. Rest well for your <span className="text-text-primary">Morning Ritual</span> scheduled at 06:30 AM.
              </p>
            </div>

            {/* Featured Alarm Box */}
            <div className="h-48 bg-bg-card rounded-3xl p-8 border border-white/5 flex items-center justify-between relative overflow-hidden shadow-glow">
              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.2em] text-text-ghost block mb-2">Upcoming Alarm</span>
                <h3 className="text-3xl font-serif italic mb-1">Morning Ritual</h3>
                <p className="text-accent text-sm">Tomorrow at 06:30 AM</p>
              </div>
              <div className="relative z-10 w-16 h-8 bg-accent rounded-full flex items-center px-1">
                <div className="w-6 h-6 bg-white rounded-full shadow-lg translate-x-8"></div>
              </div>
              <div className="absolute right-[-20px] top-[-20px] w-48 h-48 bg-accent/5 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Right Column: List of Alarms */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-[12px] uppercase tracking-[0.2em] text-text-dim font-bold">Saved Alarms</h4>
              <span className="text-[11px] text-accent cursor-pointer opacity-70 hover:opacity-100 transition-opacity">View All</span>
            </div>
            
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {alarms.map(alarm => (
                  <AlarmItem
                    key={alarm.id}
                    alarm={alarm}
                    onToggle={toggleAlarm}
                    onDelete={deleteAlarm}
                  />
                ))}
              </AnimatePresence>
              {alarms.length === 0 && (
                <div className="text-center py-12 text-text-ghost italic">No alarms set</div>
              )}
            </div>

            {/* Insights Footer */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[12px] uppercase tracking-[0.2em] text-text-dim font-bold">Sleep Insight</h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-accent/10 p-4 rounded-xl border border-accent/20">
                  <div className="text-2xl font-serif italic text-accent">84%</div>
                  <div className="text-[10px] text-text-dim uppercase tracking-tighter mt-1">Sleep Efficiency</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-2xl font-serif italic text-text-primary/70">07h 12m</div>
                  <div className="text-[10px] text-text-dim uppercase tracking-tighter mt-1">Avg. Duration</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="h-16 px-12 border-t border-white/5 flex items-center text-[10px] text-text-ghost uppercase tracking-[0.4em] shrink-0">
          Atmospheric OS v2.4 • Aura Alarm Module Active
        </footer>
      </main>

      <AddAlarmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={addAlarm}
      />

      <AlarmOverlay
        ringingAlarm={ringingAlarm}
        onSnooze={snoozeAlarm}
        onDismiss={dismissAlarm}
      />
    </div>
  );
}
