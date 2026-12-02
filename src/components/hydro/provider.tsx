import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

type AppContextValue = { user: User | null; authLoading: boolean; theme: 'light' | 'dark'; toggleTheme: () => void; signOut: () => Promise<void> };
const AppContext = createContext<AppContextValue | null>(null);
export function HydroProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [authLoading, setAuthLoading] = useState(true); const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    let alive = true;
    const refresh = async () => { try { const { data } = await supabase.auth.getUser(); if (alive) { setUser(data.user); setAuthLoading(false); } } catch { if (alive) setAuthLoading(false); } };
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { queueMicrotask(() => { void refresh(); }); });
    void refresh();
    const saved = localStorage.getItem('hydrosync-theme'); if (saved === 'dark') setTheme('dark');
    return () => { alive = false; subscription.unsubscribe(); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);
  const toggleTheme = () => { const next = theme === 'light' ? 'dark' : 'light'; setTheme(next); localStorage.setItem('hydrosync-theme', next); if (user) void supabase.from('profiles').update({ theme: next }).eq('id', user.id); };
  return <AppContext.Provider value={{ user, authLoading, theme, toggleTheme, signOut: async () => { const { error } = await supabase.auth.signOut(); if (error) throw error; setUser(null); } }}>{children}</AppContext.Provider>;
}
export function useHydro() { const ctx = useContext(AppContext); if (!ctx) throw new Error('HydroProvider is missing'); return ctx; }
