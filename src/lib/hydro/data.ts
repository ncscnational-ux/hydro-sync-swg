import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

type Tables = Database['public']['Tables'];
export type Property = Tables['properties']['Row'];
export type Zone = Tables['zones']['Row'];
export type Device = Tables['devices']['Row'];
export type AlertRecord = Tables['alerts']['Row'];
export type Maintenance = Tables['maintenance']['Row'];
export type Operation = Tables['operations']['Row'];
export type Reading = Omit<Tables['readings']['Row'], 'measurements'> & { measurements: Record<string, number> };
export type DemoId = 'home' | 'enterprise' | 'municipal';
export type Dataset = { properties: Property[]; zones: Zone[]; devices: Device[]; readings: Reading[]; alerts: AlertRecord[]; maintenance: Maintenance[]; operations: Operation[] };
export type DateRange = { start: string; end: string };
export const DEMO_END = '2026-12-02';
export const EMPTY_DATA: Dataset = { properties: [], zones: [], devices: [], readings: [], alerts: [], maintenance: [], operations: [] };
export const demoNames: Record<DemoId, string> = { home: 'Home', enterprise: 'Enterprise', municipal: 'Municipal' };
export function dateBefore(date: string, days: number) { const d = new Date(`${date}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - days); return d.toISOString().slice(0, 10); }
export function makeRange(days: number, end = DEMO_END): DateRange { return { start: dateBefore(end, days - 1), end }; }
export function validRange(range: DateRange) { return /^\d{4}-\d{2}-\d{2}$/.test(range.start) && /^\d{4}-\d{2}-\d{2}$/.test(range.end) && Number.isFinite(Date.parse(range.start)) && Number.isFinite(Date.parse(range.end)) && range.end >= range.start; }
export function inRange(date: string, range: DateRange) { const day = date.slice(0, 10); return day >= range.start && day <= range.end; }
export function filteredReadings(data: Dataset, ids: string[], range: DateRange) { return data.readings.filter(r => ids.includes(r.property_id) && inRange(r.recorded_at, range)); }
export function metric(r: Reading | undefined, key: string) { return r?.measurements[key] ?? 0; }
export function total(rows: Reading[], key: string) { return rows.reduce((sum, r) => sum + metric(r, key), 0); }
export function average(rows: Reading[], key: string) { return rows.length ? total(rows, key) / rows.length : 0; }
export function latestRows(rows: Reading[]) { const map = new Map<string, Reading>(); for (const r of rows) { const prev = map.get(r.property_id); if (!prev || prev.recorded_at < r.recorded_at) map.set(r.property_id, r); } return [...map.values()]; }
export function daySeries(rows: Reading[], keys: string[]) { const groups = new Map<string, Record<string, number | string>>(); for (const r of rows) { const date = r.recorded_at.slice(0, 10); const item = groups.get(date) ?? { date, label: new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }; for (const key of keys) item[key] = Number(item[key] ?? 0) + metric(r, key); groups.set(date, item); } return [...groups.values()].sort((a,b) => String(a['date']).localeCompare(String(b['date']))); }
export function meanSeries(rows: Reading[], keys: string[]) { const series = daySeries(rows, keys); return series.map(item => { const count = rows.filter(r => r.recorded_at.startsWith(String(item['date']))).length; const next = { ...item }; for (const k of keys) next[k] = Number(next[k]) / Math.max(1, count); return next; }); }
export function sensorCounts(devices: Device[]) { const sensors = devices.filter(d => d.device_type === 'Sensor'); return { total: sensors.length, active: sensors.filter(d => d.status === 'Connected').length, offline: sensors.filter(d => d.status === 'Offline').length, warning: sensors.filter(d => d.status === 'Warning').length, controllers: devices.filter(d => d.device_type === 'Controller').length, all: devices.length }; }
export function soilCondition(value: number, lower = 40, upper = 70) { if (value < lower * 0.5) return 'Dry'; if (value < lower) return 'Needs Irrigation'; if (value <= upper) return 'Optimal Moisture'; if (value <= upper + 15) return 'Wet'; return 'Excessively Wet'; }
export function irrigationRecommendation(value: number, lower = 40, upper = 70) { return value < lower ? 'Irrigation Required' : value <= upper ? 'Moisture Optimal' : 'Irrigation Not Required'; }
export function moringaStatus(days: number) { return days >= 15 ? 'Replacement due' : days >= 10 ? 'Replacement reminder' : 'Filter healthy'; }
export function rechargeStatus(rows: Reading[]) { if (!rows.length) return 'Insufficient Data'; if (rows.some(r => !Number.isFinite(r.measurements['groundwater']) || !Number.isFinite(r.measurements['depth']))) return 'Monitoring Warning'; return total(rows, 'recharge') > 0 ? 'Recharge Detected' : 'No Recharge Detected'; }
export function acknowledgeAlert(alert: AlertRecord): AlertRecord { return { ...alert }; }
export function fmt(value: number, digits = 0) { return value.toLocaleString('en-US', { maximumFractionDigits: digits }); }
export function volume(value: number) { return value >= 10000 ? { value: fmt(value / 1000, 1), unit: 'kL' } : { value: fmt(value), unit: 'L' }; }
export function exportCsv(name: string, rows: Record<string, unknown>[]) { if (!rows.length) return; const keys = Object.keys(rows[0] ?? {}); const quote = (v: unknown) => `"${String(v ?? '').replaceAll('"', '""')}"`; const content = [keys.map(quote).join(','), ...rows.map(row => keys.map(k => quote(row[k])).join(','))].join('\n'); const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8;' })); const a = document.createElement('a'); a.href = url; a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(url); }
export function demoQuery(id: DemoId) { return queryOptions({ queryKey: ['hydro-demo', id], staleTime: 300000, queryFn: () => loadDataset(id) }); }
export async function loadDataset(demoId?: DemoId, ownerId?: string): Promise<Dataset> {
  const q = supabase.from('properties').select('*');
  const propertiesResult = demoId ? await q.eq('demo_id', demoId).order('id') : await q.eq('owner_id', ownerId ?? '').is('demo_id', null).order('created_at');
  if (propertiesResult.error) throw new Error(propertiesResult.error.message);
  const properties = propertiesResult.data ?? []; const ids = properties.map(p => p.id);
  if (!ids.length) return EMPTY_DATA;
  const results = await Promise.all([
    supabase.from('zones').select('*').in('property_id', ids).order('id'),
    supabase.from('devices').select('*').in('property_id', ids).order('id').range(0, 1999),
    supabase.from('readings').select('*').in('property_id', ids).order('recorded_at').range(0, 1999),
    supabase.from('alerts').select('*').in('property_id', ids).order('recorded_at', { ascending: false }),
    supabase.from('maintenance').select('*').in('property_id', ids).order('due_at'),
    supabase.from('operations').select('*').in('property_id', ids).order('recorded_at', { ascending: false }),
  ]);
  for (const result of results) if (result.error) throw new Error(result.error.message);
  const [zones, devices, readings, alerts, maintenance, operations] = results;
  return { properties, zones: zones?.data ?? [], devices: devices?.data ?? [], readings: (readings?.data ?? []).map(r => ({ ...r, measurements: r.measurements as Record<string, number> })), alerts: alerts?.data ?? [], maintenance: maintenance?.data ?? [], operations: operations?.data ?? [] };
}
