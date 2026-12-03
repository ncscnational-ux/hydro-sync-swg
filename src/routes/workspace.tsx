import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { LoaderCircle, PlugZap, Plus, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useHydro } from '@/components/hydro/provider';
import { HydroMark, ThemeButton } from '@/components/hydro/brand';
import { Dashboard } from '@/components/hydro/dashboard-shell';
import { loadDataset } from '@/lib/hydro/data';
import { pageHead } from '@/lib/hydro/meta';
import { supabase } from '@/integrations/supabase/client';
export const Route=createFileRoute('/workspace')({head:()=>pageHead('Your workspace','Your personal HydroSync water-management dashboard.'),component:Workspace});
function Workspace(){const {user,authLoading,signOut}=useHydro();const navigate=useNavigate();const qc=useQueryClient();const [name,setName]=useState('');const [kind,setKind]=useState('Household');const [busy,setBusy]=useState(false);
 useEffect(()=>{if(!authLoading&&!user)void navigate({to:'/login'});},[authLoading,user,navigate]);
 const q=useQuery({queryKey:['workspace',user?.id],enabled:Boolean(user),queryFn:()=>loadDataset(undefined,user?.id)});
 if(authLoading||!user||q.isLoading)return <div className="loading-page"><LoaderCircle className="spinner"/>Loading your workspace…</div>;
 if(q.error)return <div className="loading-page"><p>Your workspace could not load.</p><Button onClick={()=>void q.refetch()}>Try again</Button></div>;
 const create=async(e:FormEvent)=>{e.preventDefault();const clean=name.trim();if(!clean)return;setBusy(true);const id=`u-${crypto.randomUUID()}`;const {error}=await supabase.from('properties').insert({id,owner_id:user.id,name:clean.slice(0,80),kind});if(!error){const zones=[['A','Kitchen','Kitchen',0.24],['B','Bathroom','Bathroom',0.38],['C','Garden','Garden',0.18],['D','Main Pipeline & Tanks','Supply',0.2]] as const;const {error:zErr}=await supabase.from('zones').insert(zones.map(([c,n,k,s])=>({id:`${id}-${c}`,property_id:id,name:n,kind:k,share:s})));if(zErr)toast.error('Zones could not be created.');}setBusy(false);if(error){toast.error('Your property could not be created.');return;}toast.success('Property created.');await qc.invalidateQueries({queryKey:['workspace',user.id]});};
 if(q.data&&q.data.properties.length){return <><div className="demo-banner" style={{margin:0,borderRadius:0}}><span><PlugZap size={14}/><strong>NO HARDWARE CONNECTED</strong></span><small>Readings appear here only once your devices report data. Nothing shown is simulated.</small></div><Dashboard data={q.data} demo={null} title={q.data.properties[0]?.name??'Your workspace'} subtitle="Personal workspace"/></>;}
 return <main className="demo-selection"><header className="public-header"><HydroMark/><div className="public-header-actions"><ThemeButton/><Button variant="ghost" onClick={async()=>{await signOut();void navigate({to:'/login'});}}>Sign out</Button></div></header><section className="empty-workspace"><PlugZap/><h2>Set up your first property</h2><p>Your personal workspace is separate from the demos. Add a property to start; it will show “disconnected” until real devices send readings.</p><form className="workspace-form" onSubmit={create}><label>Property name<input required maxLength={80} value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Green Valley Home"/></label><label>Property type<select value={kind} onChange={e=>setKind(e.target.value)}><option>Household</option><option>Office</option><option>School</option><option>Hospital</option><option>Residential</option><option>Commercial</option></select></label><Button type="submit" disabled={busy}>{busy?<LoaderCircle className="spinner"/>:<Plus/>}Create property</Button></form><Button asChild variant="link"><Link to="/demos">Or explore the demos<ArrowRight/></Link></Button></section></main>;
}
