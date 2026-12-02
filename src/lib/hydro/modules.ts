import { LayoutDashboard, Droplets, Radio, Monitor, ToggleRight, Waves, Sun, Wifi, Cpu, ArrowDownToLine, CloudRain, Recycle, Sprout, Bell, Wrench, ChartNoAxesCombined, Settings } from 'lucide-react';
export const modules = [
 { id:'overview',label:'Overview',icon:LayoutDashboard,group:'MONITORING',description:'Your water system, at a glance.' },
 { id:'water',label:'Water Monitoring',icon:Droplets,group:'MONITORING',description:'Follow your supply, consumption, storage and water quality.' },
 { id:'sensors',label:'Sensors & Devices',icon:Radio,group:'MONITORING',description:'Every connected sensor and monitoring device, in one place.' },
 { id:'lcd',label:'LCD Display',icon:Monitor,group:'MONITORING',description:'Local readings from your controller display.' },
 { id:'valves',label:'Smart Valves',icon:ToggleRight,group:'MONITORING',description:'Zone valves, supply protection and operation history.' },
 { id:'pumps',label:'Pump Monitoring',icon:Waves,group:'MONITORING',description:'Pump activity, runtime and energy consumption.' },
 { id:'energy',label:'Energy & Solar',icon:Sun,group:'RESOURCES',description:'Energy generated. Energy consumed. Clearly separated.' },
 { id:'iot',label:'IoT Monitoring',icon:Wifi,group:'RESOURCES',description:'Connectivity, transmissions and communication health.' },
 { id:'controllers',label:'Controllers & Arduino',icon:Cpu,group:'RESOURCES',description:'Controller diagnostics, firmware and connected sensors.' },
 { id:'groundwater',label:'Groundwater Monitoring',icon:ArrowDownToLine,group:'RESOURCES',description:'Water level, borewell extraction and recharge trends.' },
 { id:'rainwater',label:'Rainwater Harvesting',icon:CloudRain,group:'RESOURCES',description:'From rainfall to collected and stored water.' },
 { id:'greywater',label:'Greywater Treatment',icon:Recycle,group:'RESOURCES',description:'Six stages of treatment, recovery and non-potable reuse.' },
 { id:'irrigation',label:'Soil Moisture & Irrigation',icon:Sprout,group:'RESOURCES',description:'Zone-specific moisture and intelligent irrigation recommendations.' },
 { id:'alerts',label:'Alerts & Notifications',icon:Bell,group:'MANAGEMENT',description:'Stay ahead of system warnings and recommended actions.' },
 { id:'maintenance',label:'Maintenance & Service',icon:Wrench,group:'MANAGEMENT',description:'Routine checkups, filter replacement and service history.' },
 { id:'analytics',label:'Analytics & Reports',icon:ChartNoAxesCombined,group:'MANAGEMENT',description:'Understand trends and export your historical readings.' },
 { id:'settings',label:'Settings',icon:Settings,group:'MANAGEMENT',description:'Your profile, zones and system preferences.' },
] as const;
export type ModuleId = typeof modules[number]['id'];
export function moduleInfo(id:string) { return modules.find(m=>m.id===id); }
