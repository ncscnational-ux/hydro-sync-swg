import { createFileRoute } from '@tanstack/react-router';
import { AuthScreen } from '@/components/hydro/auth-screen';
import { pageHead } from '@/lib/hydro/meta';
import reservoir from '@/assets/reservoir.asset.json';
export const Route = createFileRoute('/login')({ head:()=>pageHead('Sign in','Access your personal HydroSync water-management workspace or explore three simulated demo accounts.',reservoir.url), component:AuthScreen });
