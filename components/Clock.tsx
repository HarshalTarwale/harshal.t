'use client';

import { useEffect, useState } from 'react';

// Live clock (Nagpur / Dubai / London). Renders the design's "--:--" placeholder on the server,
// then ticks every second in the visitor's browser.
const formatters = new Map<string, Intl.DateTimeFormat>();
const format = (tz: string, seconds: boolean, now: Date) => {
  const key = `${tz}|${seconds}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: seconds ? '2-digit' : undefined, hour12: false });
    formatters.set(key, f);
  }
  return f.format(now);
};

export function Clock({ tz, seconds = false }: { tz: string; seconds?: boolean }) {
  const [text, setText] = useState(seconds ? '--:--:--' : '--:--');

  useEffect(() => {
    const tick = () => setText(format(tz, seconds, new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [tz, seconds]);

  return <time className="clock" suppressHydrationWarning>{text}</time>;
}
