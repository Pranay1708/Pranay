export type Day = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface Alarm {
  id: string;
  time: string; // "HH:mm" format
  label: string;
  days: Day[];
  enabled: boolean;
  isSnoozed?: boolean;
  snoozeTime?: number; // timestamp
}

export const DAYS: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
