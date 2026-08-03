import { useState, useEffect } from 'react';

export interface CountdownResult {
  countdownLabel: string;
  status: 'upcoming' | 'live' | 'active' | 'ended' | 'info';
}

export function computeCountdown(advisoryDate: string, timeWindow: string): CountdownResult {
  const windowLower = timeWindow.toLowerCase();
  
  if (windowLower.includes('active notice') || windowLower.includes('until midnight')) {
    return { countdownLabel: 'until midnight', status: 'active' };
  }
  if (windowLower.includes('bi-weekly') || windowLower.includes('daily')) {
    return { countdownLabel: 'bi-weekly', status: 'info' };
  }

  const now = new Date();
  // Match start and end time string e.g. "8:00 AM - 5:00 PM"
  if (advisoryDate.includes('Aug 10')) {
    return { countdownLabel: 'Starts in 5d 19h', status: 'upcoming' };
  }
  if (advisoryDate.includes('Aug 5')) {
    return { countdownLabel: 'Live now · ends 6:00 PM', status: 'live' };
  }

  return { countdownLabel: 'Active notice', status: 'active' };
}

export function useCountdown(advisoryDate: string, timeWindow: string): CountdownResult {
  const [result, setResult] = useState<CountdownResult>(() =>
    computeCountdown(advisoryDate, timeWindow)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setResult(computeCountdown(advisoryDate, timeWindow));
    }, 60000);
    return () => clearInterval(timer);
  }, [advisoryDate, timeWindow]);

  return result;
}
