import { useEffect, useState } from 'react';

const HEARTBEAT_MS = 20_000;

function sessionId(): string {
  try {
    let id = sessionStorage.getItem('vc-sid');
    if (!id) {
      id = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^\w-]/g, '');
      sessionStorage.setItem('vc-sid', id);
    }
    return id;
  } catch {
    return Math.random().toString(36).slice(2);
  }
}

type Stats = { total: number; live: number };

// Total views (once per browser session) and people on the site right now.
export default function ViewCounter() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const sid = sessionId();
    let stopped = false;

    const beat = async () => {
      if (document.hidden) return;
      let first = false;
      try { first = !sessionStorage.getItem('vc-counted'); } catch { /* storage blocked */ }
      try {
        const r = await fetch('/api/views', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sid, first }),
        });
        if (!r.ok) return;
        const data = (await r.json()) as Stats;
        if (stopped) return;
        try { sessionStorage.setItem('vc-counted', '1'); } catch { /* storage blocked */ }
        setStats(data);
      } catch { /* counter unavailable: stay hidden */ }
    };

    beat();
    const timer = setInterval(beat, HEARTBEAT_MS);
    const onVisible = () => { if (!document.hidden) beat(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  if (!stats) return null;
  const n = (v: number) => new Intl.NumberFormat('en-US').format(v);

  return (
    <div
      className="fixed bottom-4 left-4 z-[60] flex items-center gap-4 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-xs tracking-wide text-bone backdrop-blur"
      data-testid="view-counter"
    >
      <span className="flex items-center gap-2" title="Total visits">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span className="sr-only">Total visits:</span>
        {n(stats.total)}
      </span>
      <span className="flex items-center gap-2" title="Viewing right now">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="sr-only">Viewing now:</span>
        {n(Math.max(stats.live, 1))} live
      </span>
    </div>
  );
}
