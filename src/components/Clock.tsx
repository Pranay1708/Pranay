import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="clock-container" className="flex flex-col items-start justify-center">
      <span className="text-[11px] uppercase tracking-[0.4em] text-accent mb-4 font-bold">San Francisco, CA</span>
      <div id="clock-display" className="flex items-baseline space-x-4">
        <h1 className="text-[140px] font-light tracking-tighter leading-none text-white tabular-nums">
          {format(time, 'HH:mm')}
        </h1>
        <span className="text-4xl font-serif italic text-text-ghost">
          {format(time, 'aa')}
        </span>
      </div>
      <div id="date-display" className="text-sm uppercase tracking-[0.2em] text-text-dim mt-2 font-medium">
        {format(time, 'EEEE, MMM do')}
      </div>
    </div>
  );
}
