'use client';

import { useState, useEffect } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/auth/user-nav';
import { Logo } from '@/components/icons/logo';
import { ProfileList } from './profile-list';
import { StatusPanel } from './status-panel';
import { mockProfiles, mockConnections } from '@/lib/data';
import type { VpnProfile, VpnConnection } from '@/lib/types';
import { ProfileForm } from './profile-form';
import { useToast } from '@/hooks/use-toast';

// A helper function to simulate async operations
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function VpnDashboard() {
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<VpnProfile[]>([]);
  const [connections, setConnections] = useState<Record<string, VpnConnection>>({});
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  const [isFormOpen, setFormOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<VpnProfile | null>(null);

  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  
  const [connectionInterval, setConnectionInterval] = useState<NodeJS.Timeout | null>(null);

  // Load initial data
  useEffect(() => {
    setProfiles(mockProfiles);
    setConnections(mockConnections);
    if (mockProfiles.length > 0) {
      setSelectedProfileId(mockProfiles[0].id);
    }
  }, []);

  const handleConnect = async (profileId: string) => {
    setIsConnecting(true);
    toast({ title: 'Connecting...', description: `Establishing connection for ${profiles.find(p=>p.id===profileId)?.name}` });

    // Simulate connecting process
    setConnections(prev => ({
      ...prev,
      [profileId]: { ...prev[profileId], status: 'connecting', logs: ['Attempting to connect...'] }
    }));
    await sleep(2000);

    const logs = [
      'Connection attempt successful.',
      'Authenticating...',
      'Authentication successful.',
      'Assigning IP address...',
      'IP 192.168.1.100 assigned.',
      'Connection established.',
    ];

    setConnections(prev => ({
      ...prev,
      [profileId]: { ...prev[profileId], status: 'connected', ipAddress: '192.168.1.100', logs }
    }));

    toast({ title: 'Connected!', description: `Successfully connected to ${profiles.find(p=>p.id===profileId)?.name}` });
    setIsConnecting(false);

    // Simulate real-time data updates
    const interval = setInterval(() => {
        setConnections(prev => {
            const conn = prev[profileId];
            if (conn && conn.status === 'connected') {
                const newRx = conn.rxTotal + Math.random() * 10000;
                const newTx = conn.txTotal + Math.random() * 5000;
                return {
                    ...prev,
                    [profileId]: {
                        ...conn,
                        duration: conn.duration + 1,
                        rxRate: Math.random() * 1000,
                        txRate: Math.random() * 500,
                        rxTotal: newRx,
                        txTotal: newTx,
                    }
                }
            }
            return prev;
        });
    }, 1000);
    setConnectionInterval(interval);
  };
  
  const handleDisconnect = async (profileId: string) => {
    setIsDisconnecting(true);
    toast({ title: 'Disconnecting...', description: `Closing connection for ${profiles.find(p=>p.id===profileId)?.name}` });

    if(connectionInterval) {
        clearInterval(connectionInterval);
        setConnectionInterval(null);
    }

    setConnections(prev => ({
      ...prev,
      [profileId]: { ...prev[profileId], status: 'disconnecting', logs: [...prev[profileId].logs, 'Disconnecting...'] }
    }));
    await sleep(1500);

    setConnections(prev => ({
      ...prev,
      [profileId]: { ...mockConnections[profileId], status: 'disconnected', logs: ['Disconnected. Ready to connect.'] }
    }));
    
    toast({ title: 'Disconnected', description: 'Connection closed.' });
    setIsDisconnecting(false);
  };

  const handleNewProfile = () => {
    setEditingProfile(null);
    setFormOpen(true);
  };

  const handleEditProfile = (profile: VpnProfile) => {
    setEditingProfile(profile);
    setFormOpen(true);
  };
  
  const refreshProfiles = () => {
    // This would re-fetch from the database in a real app
    console.log("Refreshing profiles list");
  }

  const selectedProfile = selectedProfileId ? profiles.find((p) => p.id === selectedProfileId) || null : null;
  const selectedConnection = selectedProfileId ? connections[selectedProfileId] || null : null;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar variant="inset" collapsible="icon">
          <ProfileList
            profiles={profiles}
            selectedProfileId={selectedProfileId}
            onSelectProfile={setSelectedProfileId}
            onNewProfile={handleNewProfile}
            onEditProfile={handleEditProfile}
            onDelete={refreshProfiles}
          />
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-lg sm:px-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <Logo className="hidden h-6 w-6 text-primary md:block" />
              <h1 className="text-xl font-bold">VPN Commander</h1>
            </div>
            <UserNav />
          </header>
          <main className="flex-1 p-4 md:p-6">
            <StatusPanel
              profile={selectedProfile}
              connection={selectedConnection}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
              isConnecting={isConnecting}
              isDisconnecting={isDisconnecting}
            />
          </main>
        </SidebarInset>
      </div>
      <ProfileForm 
        open={isFormOpen} 
        onOpenChange={setFormOpen} 
        profile={editingProfile}
        onSave={refreshProfiles}
      />
    </SidebarProvider>
  );
}
