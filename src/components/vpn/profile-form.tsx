'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { VpnProfileSchema } from '@/lib/schemas';
import type { VpnProfile } from '@/lib/types';
import { useEffect, useState, useTransition } from 'react';
import { saveProfile } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type ProfileFormProps = {
  profile?: VpnProfile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: () => void;
};

export function ProfileForm({ profile, open, onOpenChange, onSave }: ProfileFormProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof VpnProfileSchema>>({
    resolver: zodResolver(VpnProfileSchema),
    defaultValues: {
      name: '',
      type: 'openfortivpn',
      host: '',
      port: 443,
      username: '',
      passwordFilePath: '',
      interfaceName: '',
      extraArgs: '',
      configFilePath: '',
      authFilePath: '',
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset(profile);
    } else {
      form.reset({
        name: '',
        type: 'openfortivpn',
        host: '',
        port: 443,
        username: '',
        passwordFilePath: '',
        interfaceName: '',
        extraArgs: '',
        configFilePath: '',
        authFilePath: '',
      });
    }
  }, [profile, form, open]);

  const onSubmit = (values: z.infer<typeof VpnProfileSchema>) => {
    startTransition(async () => {
      const result = await saveProfile(values);
      if (result.success) {
        toast({ title: 'Success', description: result.success });
        onSave();
        onOpenChange(false);
      } else {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      }
    });
  };

  const vpnType = form.watch('type');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{profile ? 'Edit Profile' : 'Create New Profile'}</DialogTitle>
          <DialogDescription>
            {profile ? 'Edit your VPN profile details.' : 'Enter the details for your new VPN profile.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Work VPN" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>VPN Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a VPN type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="openfortivpn">openfortivpn</SelectItem>
                      <SelectItem value="openvpn">openvpn</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {vpnType === 'openvpn' && (
              <>
                <FormField
                  control={form.control}
                  name="configFilePath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Config File Path</FormLabel>
                      <FormControl>
                        <Input placeholder="/path/to/config.ovpn" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="authFilePath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Auth File Path</FormLabel>
                      <FormControl>
                        <Input placeholder="/path/to/auth.txt" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {vpnType === 'openfortivpn' && (
              <>
                <FormField
                  control={form.control}
                  name="host"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Host</FormLabel>
                      <FormControl>
                        <Input placeholder="vpn.example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="port"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Port</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="443" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input placeholder="john.doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="passwordFilePath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password File Path</FormLabel>
                      <FormControl>
                        <Input placeholder="/path/to/password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            <FormField
              control={form.control}
              name="interfaceName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interface Name</FormLabel>
                  <FormControl>
                    <Input placeholder="ppp0" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="extraArgs"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Extra Arguments (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="--no-dns" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
