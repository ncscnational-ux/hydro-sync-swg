import { Check, Moon, Sun, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { palettes } from '@/lib/hydro/appearance';
import { useHydro } from './provider';
export function AppearancePanel() {
  const { palette, setPalette, mode, setMode, user } = useHydro();
  return <section className="panel appearance-panel"><div className="panel-heading"><div><h2>Appearance &amp; Themes</h2><p>{user ? 'Saved to your profile and restored on every device.' : 'Saved on this device for demo visits.'}</p></div></div>
    <div className="mode-switch" role="radiogroup" aria-label="Appearance mode">{([['light', 'Light', Sun], ['dark', 'Dark', Moon], ['system', 'System default', Monitor]] as const).map(([id, label, Icon]) => <button key={id} role="radio" aria-checked={mode === id} className={mode === id ? 'selected' : ''} onClick={() => setMode(id)}><Icon size={15}/>{label}</button>)}</div>
    <div className="theme-cards">{palettes.map(p => { const [c1, c2, c3, c4] = p.colors.map(c => c.hex); const on = palette === p.id; return <article key={p.id} className={`theme-card ${on ? 'theme-card-on' : ''}`}>
      <div className="theme-preview" style={{ background: c1 }} aria-hidden="true"><div className="tp-side" style={{ background: c2 }}><i style={{ background: c4 }}/><i/><i/></div><div className="tp-main"><div className="tp-metrics"><span style={{ background: c2 }}><b style={{ background: c4 }}/></span><span style={{ background: c2 }}><b style={{ background: c3 }}/></span></div><svg viewBox="0 0 100 34" preserveAspectRatio="none"><path d="M0 28 C15 20 25 26 40 16 S70 8 100 4 V34 H0Z" fill={c3} opacity=".55"/><path d="M0 28 C15 20 25 26 40 16 S70 8 100 4" fill="none" stroke={c4} strokeWidth="1.6"/></svg></div></div>
      <div className="theme-card-body"><div className="theme-card-title"><h3>{p.name}</h3>{on && <span className="selected-badge"><Check size={12}/>Selected</span>}</div><ul className="theme-colors">{p.colors.map(c => <li key={c.hex}><i style={{ background: c.hex }}/><span>{c.name}<small>{c.hex}</small></span></li>)}</ul><Button className="w-full" size="sm" variant={on ? 'secondary' : 'default'} disabled={on} onClick={() => setPalette(p.id)}>{on ? 'Applied' : 'Apply theme'}</Button></div></article>; })}</div></section>;
}
