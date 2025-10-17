import { z } from 'zod';

export const VpnProfileSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  type: z.enum(['openfortivpn', 'openvpn'], {
    required_error: 'You need to select a VPN type.',
  }),
  host: z.string().min(1, 'Host is required.'),
  port: z.coerce.number().min(1, 'Port is required.').max(65535, 'Port must be between 1 and 65535.'),
  username: z.string().min(1, 'Username is required.'),
  passwordFilePath: z.string().min(1, 'Password file path is required.'),
  interfaceName: z.string().min(1, 'Interface name is required.'),
  extraArgs: z.string().optional(),
  configFilePath: z.string().optional(),
  authFilePath: z.string().optional(),
});
