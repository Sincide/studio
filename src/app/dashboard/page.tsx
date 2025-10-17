import { VpnDashboard } from '@/components/vpn/vpn-dashboard';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function DashboardSkeleton() {
    return (
        <div className="flex h-screen w-full p-2">
            <Skeleton className="hidden md:block md:w-64 mr-2" />
            <div className="flex-1 flex flex-col gap-2">
                <Skeleton className="h-14 w-full" />
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-2">
                    <Skeleton className="w-full h-full" />
                    <Skeleton className="w-full h-full" />
                </div>
            </div>
        </div>
    )
}

export default function DashboardPage() {
  // In a real app, you would protect this route and only render
  // the dashboard if the user is authenticated.
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <VpnDashboard />
    </Suspense>
  );
}
