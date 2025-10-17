'use client';

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MoreVertical, Plus, Trash2 } from 'lucide-react';
import type { VpnProfile } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import { useState, useTransition } from 'react';
import { deleteProfile } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type ProfileListProps = {
  profiles: VpnProfile[];
  selectedProfileId: string | null;
  onSelectProfile: (id: string) => void;
  onNewProfile: () => void;
  onEditProfile: (profile: VpnProfile) => void;
  onDelete: () => void;
};

export function ProfileList({
  profiles,
  selectedProfileId,
  onSelectProfile,
  onNewProfile,
  onEditProfile,
  onDelete,
}: ProfileListProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [profileToDelete, setProfileToDelete] = useState<VpnProfile | null>(null);

  const handleDeleteClick = (profile: VpnProfile) => {
    setProfileToDelete(profile);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (!profileToDelete) return;
    startTransition(async () => {
      const result = await deleteProfile(profileToDelete.id);
      if (result.success) {
        toast({ title: 'Success', description: result.success });
        onDelete();
      } else {
        toast({ title: 'Error', description: 'Failed to delete profile.', variant: 'destructive' });
      }
      setIsAlertOpen(false);
      setProfileToDelete(null);
    });
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Profiles</h2>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onNewProfile}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {profiles.map((profile) => (
            <SidebarMenuItem key={profile.id}>
              <SidebarMenuButton
                onClick={() => onSelectProfile(profile.id)}
                isActive={profile.id === selectedProfileId}
                className="w-full justify-start"
              >
                {profile.name}
              </SidebarMenuButton>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuAction>
                    <MoreVertical className="h-4 w-4" />
                  </SidebarMenuAction>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => onEditProfile(profile)}>
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => handleDeleteClick(profile)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the profile for{' '}
              <span className="font-semibold">{profileToDelete?.name}</span>. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
