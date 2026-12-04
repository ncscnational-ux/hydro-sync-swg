import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { isMode, isPalette, resolveMode, type Mode, type Palette } from '@/lib/hydro/appearance';

type AppContextValue = { user: User | null; authLoading: boolean; theme: 'light' | 'dark'; toggleTheme: () => void; mode: Mode; setMode: (m: Mode) => void; palette: Palette; setPalette: (p: Palette) => void; signOut: () => Promise<void> };
const AppContext = createContext<AppContextValue | null>(null);
export function HydroProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [authLoading, setAuthLoading] = useState(true);
  const [mode, setModeState] = useState<Mode>('light'); const [palette, setPaletteState] = useState<Palette>('ocean'); const [systemDark, setSystemDark] = useState(false);
  const theme = resolveMode(mode, systemDark);
  useEffect(() => {
    let alive = true;
    const refresh = async () => { try { const { data } = await supabase.auth.getUser(); if (alive) { setUser(data.user); setAuthLoading(false); } } catch { if (alive) setAuthLoading(false); } };
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { queueMicrotask(() => { void refresh(); }); });
    void refresh();
    const m = localStorage.getItem('hydrosync-mode') ?? localStorage.getItem('hydrosync-theme'); if (isMode(m)) setModeState(m);
    const p = localStorage.getItem('hydrosync-palette'); if (isPalette(p)) setPaletteState(p);
    const mq = window.matchMedia('(prefers-color-scheme: dark)'); setSystemDark(mq.matches); const onMq = (e: MediaQueryListEvent) => setSystemDark(e.matches); mq.addEventListener('change', onMq);
    return () => { alive = false; subscription.unsubscribe(); mq.removeEventListener('change', onMq); };
  }, []);
  // Restore a signed-in user's own saved appearance.
  useEffect(() => { if (!user) return; void supabase.from('profiles').select('theme,preferences').eq('id', user.id).maybeSingle().then(({ data }) => { const prefs = (data?.preferences ?? {}) as Record<string, unknown>; const m = isMode(prefs['mode']) ? prefs['mode'] : isMode(data?.theme) ? data.theme : null; if (m) { setModeState(m); localStorage.setItem('hydrosync-mode', m); } if (isPalette(prefs['palette'])) { setPaletteState(prefs['palette']); localStorage.setItem('hydrosync-palette', prefs['palette']); } }); }, [user]);
  useEffect(() => { const el = document.documentElement; el.classList.toggle('dark', theme === 'dark'); el.dataset['palette'] = palette; }, [theme, palette]);
  const persist = async (next: { mode: Mode; palette: Palette }) => { localStorage.setItem('hydrosync-mode', next.mode); localStorage.setItem('hydrosync-palette', next.palette); if (!user) return; const { data } = await supabase.from('profiles').select('preferences').eq('id', user.id).maybeSingle(); const prefs = { ...((data?.preferences ?? {}) as Record<string, unknown>), mode: next.mode, palette: next.palette }; await supabase.from('profiles').update({ theme: next.mode, preferences: prefs }).eq('id', user.id); };
  const setMode = (m: Mode) => { setModeState(m); void persist({ mode: m, palette }); };
  const setPalette = (p: Palette) => { setPaletteState(p); void persist({ mode, palette: p }); };
  const toggleTheme = () => setMode(theme === 'light' ? 'dark' : 'light');
  return <AppContext.Provider value={{ user, authLoading, theme, toggleTheme, mode, setMode, palette, setPalette, signOut: async () => { const { error } = await supabase.auth.signOut(); if (error) throw error; setUser(null); } }}>{children}</AppContext.Provider>;
}
export function useHydro() { const ctx = useContext(AppContext); if (!ctx) throw new Error('HydroProvider is missing'); return ctx; }
