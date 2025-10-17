export type VpnProfileType = 'openfortivpn' | 'openvpn';

export type VpnProfile = {
  id: string;
  name: string;
  type: VpnProfileType;
  host: string;
  port: number;
  username: string;
  passwordFilePath: string;
  configFilePath?: string;
  authFilePath?: string;
  interfaceName: string;
  extraArgs?: string;
  createdAt: number;
};

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'disconnecting' | 'error';

export type VpnConnection = {
  profileId: string;
  status: ConnectionStatus;
  ipAddress?: string;
  rxTotal: number;
  txTotal: number;
  rxRate: number;
  txRate: number;
  duration: number; // in seconds
  logs: string[];
};

export type LogEntry = {
  timestamp: number;
  message: string;
};
