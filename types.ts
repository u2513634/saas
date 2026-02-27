
export type Status = 'Success' | 'Failure' | 'Pending' | 'In Progress';
export type Role = 'Admin' | 'Manager' | 'Editor' | 'Viewer';
export type ManagedState = 'Pending' | 'Approved' | 'Ignored';
export type DeviceHealthStatus = 'Clear' | 'Critical' | 'Trouble' | 'UnManaged';

export interface BackupHistoryItem {
  id: string;
  date: string;
  device: string;
  type: 'Full' | 'Incremental' | 'Differential';
  status: Status;
  size: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  device: string;
  action: string;
  status: Status;
  details?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

export interface StorageItem {
  id: string;
  name: string;
  usage: number; // percentage
  total: string;
  tier: 'Hot' | 'Cold' | 'Archive';
}

export interface Device {
  id: string;
  name: string;
  hostname?: string;
  ipAddress: string;
  macAddress?: string;
  type: 'Router' | 'Switch' | 'Firewall' | 'Server';
  vendor: string;
  model: string;
  location: string;
  group: string;
  status: 'Online' | 'Offline';
  lastBackup: string;
  backupStatus: Status;
  nextScheduled?: string;
  managedState?: ManagedState;
  healthStatus?: DeviceHealthStatus;
  complianceScore?: number;
  interfaces?: number;
  discoveredTime?: string;
  contactName?: string;
  department?: string;
  category?: string;
  lastModifiedBy?: string;
}

export enum Module {
  Dashboard = 'dashboard',
  Inventory = 'inventory',
  Restore = 'restore',
  Auditing = 'auditing',
  Storage = 'storage',
  Discovery = 'discovery',
  Admin = 'admin',
  Backup = 'backup',
  ConfigWizard = 'config_wizard'
}

export type RolePermissionsMap = Record<Role, Record<Module, boolean>>;

export type NotificationChannel = 'Email' | 'SMS' | 'Push' | 'Slack';

export interface NotificationRule {
  id: string;
  event: string;
  description: string;
  category: 'Security' | 'System' | 'Backup';
  channels: NotificationChannel[];
}

export interface SystemSettings {
  platformName: string;
  timezone: string;
  maintenanceMode: boolean;
  normalization: {
    autoTrim: boolean;
    standardizeTimestamps: boolean;
    caseInsensitiveSearch: boolean;
    schemaEnforcement: boolean;
  };
}

export type CredentialType = 'SSH' | 'SNMPv2' | 'SNMPv3' | 'API_KEY';

export interface SecurityProfile {
  id: string;
  name: string;
  type: CredentialType;
  description: string;
  updatedAt: string;
  details: Record<string, string>;
}
