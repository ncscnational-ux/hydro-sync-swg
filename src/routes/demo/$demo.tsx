import { createFileRoute, notFound, Link, type ErrorComponentProps } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Dashboard } from '@/components/hydro/dashboard-shell';
import { demoQuery, type DemoId } from '@/lib/hydro/data';
import { pageHead } from '@/lib/hydro/meta';
import { Button } from '@/components/ui/button';
const titles:Record<DemoId,[string,string]>={home:['HydroSync Home','Household water management'],enterprise:['HydroSync Enterprise','5 commercial properties'],municipal:['HydroSync Municipal','City-scale water network']};
export const Route=createFileRoute('/demo/$demo')({
 loader:({params,context})=>{const id=params.demo;if(!(id in titles))throw notFound();return context.queryClient.ensureQueryData(demoQuery(id as DemoId));},
 head:({params})=>pageHead(titles[params.demo as DemoId]?.[0]??'Demo','HydroSync demo dashboard with clearly labelled simulated water, energy and device readings.'),
 component:DemoPage,
 errorComponent:({error}:ErrorComponentProps)=><div className="loading-page"><p>{error instanceof Error?error.message:'This demo could not load.'}</p><Button asChild><Link to="/demos">Back to demos</Link></Button></div>,
 notFoundComponent:()=><div className="loading-page"><p>That demo account doesn’t exist.</p><Button asChild><Link to="/demos">Choose a demo</Link></Button></div>,
});
function DemoPage(){const {demo}=Route.useParams();const id=demo as DemoId;const {data}=useSuspenseQuery(demoQuery(id));const [title,subtitle]=titles[id];return <Dashboard key={id} data={data} demo={id} title={title} subtitle={subtitle}/>;}
