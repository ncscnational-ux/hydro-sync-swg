import { describe, expect, it } from 'vitest';
import { soilCondition, irrigationRecommendation, moringaStatus, rechargeStatus, validRange, makeRange, filteredReadings, total, sensorCounts, type Dataset, type Reading, type Device } from '@/lib/hydro/data';
const r=(id:string,day:string,m:Record<string,number>):Reading=>({id:Math.random(),property_id:id,recorded_at:`${day}T15:00:00Z`,measurements:m,simulated:true});
describe('HydroSync rules',()=>{
 it('irrigation follows the configured moisture thresholds',()=>{expect(irrigationRecommendation(30)).toBe('Irrigation Required');expect(irrigationRecommendation(55)).toBe('Moisture Optimal');expect(irrigationRecommendation(80)).toBe('Irrigation Not Required');expect(soilCondition(15)).toBe('Dry');expect(soilCondition(95)).toBe('Excessively Wet');});
 it('Moringa reminder on Day 10, replacement due on Day 15',()=>{expect(moringaStatus(9)).toBe('Filter healthy');expect(moringaStatus(10)).toBe('Replacement reminder');expect(moringaStatus(15)).toBe('Replacement due');});
 it('rainfall alone never implies groundwater recharge',()=>{expect(rechargeStatus([r('a','2026-12-01',{rainfall:30,groundwater:60,depth:18,recharge:0})])).toBe('No Recharge Detected');expect(rechargeStatus([])).toBe('Insufficient Data');});
 it('end date cannot be earlier than start date',()=>{expect(validRange({start:'2026-12-02',end:'2026-12-01'})).toBe(false);expect(validRange({start:'2026-11-01',end:'2026-11-30'})).toBe(true);});
 it('changing date range changes the totals',()=>{const data={readings:[r('a','2026-12-02',{consumed:10}),r('a','2026-11-20',{consumed:5})]} as unknown as Dataset;expect(total(filteredReadings(data,['a'],makeRange(1)),'consumed')).toBe(10);expect(total(filteredReadings(data,['a'],makeRange(30)),'consumed')).toBe(15);});
 it('sensor counts come from device records',()=>{const d=(s:string,t='Sensor')=>({status:s,device_type:t}) as Device;expect(sensorCounts([d('Connected'),d('Offline'),d('Warning'),d('Connected','Controller')])).toMatchObject({total:3,active:1,offline:1,warning:1,controllers:1});});
});
