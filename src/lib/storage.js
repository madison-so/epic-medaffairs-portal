import { useEffect, useState, useCallback } from 'react';

// Submissions stay in this browser (localStorage) and sync between tabs.
// Nothing is sent to a server.
const KEY = 'epicMA_v3';

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};

export function useSubmissions() {
  const [subs, setSubs] = useState(load);

  useEffect(() => {
    const onStorage = (e) => { if (e.key === KEY) setSubs(load()); };
    window.addEventListener('storage', onStorage);
    let bc;
    try { bc = new BroadcastChannel('epicMA'); bc.onmessage = () => setSubs(load()); } catch { /* unsupported */ }
    return () => { window.removeEventListener('storage', onStorage); bc?.close(); };
  }, []);

  const persist = useCallback((next) => {
    setSubs(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
    try { const bc = new BroadcastChannel('epicMA'); bc.postMessage(1); bc.close(); } catch { /* unsupported */ }
  }, []);

  const add = useCallback((entry) => persist([...load(), { ...entry, t: Date.now() }]), [persist]);
  const clear = useCallback(() => persist([]), [persist]);

  return { subs, add, clear };
}

export function useHashRoute(views, fallback = 'home') {
  const read = () => {
    const h = window.location.hash.slice(1);
    return views.includes(h) ? h : fallback;
  };
  const [view, setView] = useState(read);
  useEffect(() => {
    const onHash = () => { setView(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return view;
}
