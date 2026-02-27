
import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  RotateCcw, 
  ClipboardCheck, 
  HardDrive, 
  UserCog, 
  CheckCircle2,
  Clock,
  XCircle,
  ClipboardList,
  AlertCircle,
  CircleSlash,
  Database,
  Activity,
  Wand2
} from 'lucide-react';
import { Module, BackupHistoryItem, AuditLog, User, StorageItem, RolePermissionsMap, Device } from './types';

export const MODULE_CONFIG = [
  { id: Module.Dashboard, label: 'Dashboard', icon: <LayoutDashboard size={20} />, color: 'blue', group: 'main' },
  { id: Module.Inventory, label: 'Devices', icon: <ClipboardList size={20} />, color: 'emerald', group: 'main' },
  { id: Module.ConfigWizard, label: 'Config Wizard', icon: <Wand2 size={20} />, color: 'violet', group: 'main' },
  { id: Module.Backup, label: 'Templates', icon: <Database size={20} />, color: 'indigo', group: 'main' },
  { id: Module.Restore, label: 'Compliance', icon: <RotateCcw size={20} />, color: 'emerald', group: 'main' },
  { id: Module.Auditing, label: 'Logs', icon: <ClipboardCheck size={20} />, color: 'amber', group: 'main' },
  { id: Module.Storage, label: 'Storage', icon: <HardDrive size={20} />, color: 'rose', group: 'main' },
  { id: Module.Discovery, label: 'Discovery', icon: <Search size={20} />, color: 'indigo', group: 'settings' },
  { id: Module.Admin, label: 'Settings', icon: <UserCog size={20} />, color: 'slate', group: 'settings' },
];

export const INITIAL_ROLE_PERMISSIONS: RolePermissionsMap = {
  Admin: { [Module.Dashboard]: true, [Module.Inventory]: true, [Module.Discovery]: true, [Module.Restore]: true, [Module.Auditing]: true, [Module.Storage]: true, [Module.Admin]: true, [Module.Backup]: true, [Module.ConfigWizard]: true },
  Manager: { [Module.Dashboard]: true, [Module.Inventory]: true, [Module.Discovery]: true, [Module.Restore]: true, [Module.Auditing]: true, [Module.Storage]: true, [Module.Admin]: false, [Module.Backup]: true, [Module.ConfigWizard]: true },
  Editor: { [Module.Dashboard]: true, [Module.Inventory]: true, [Module.Discovery]: true, [Module.Restore]: false, [Module.Auditing]: false, [Module.Storage]: true, [Module.Admin]: false, [Module.Backup]: true, [Module.ConfigWizard]: true },
  Viewer: { [Module.Dashboard]: true, [Module.Inventory]: true, [Module.Discovery]: false, [Module.Restore]: false, [Module.Auditing]: true, [Module.Storage]: false, [Module.Admin]: false, [Module.Backup]: false, [Module.ConfigWizard]: false },
};

export const MOCK_DEVICES: Device[] = [
  { 
    id: 'd501', name: 'OPM-Unknown1', ipAddress: '10.5.5.1', type: 'Server', vendor: 'Unknown', model: 'Unknown', 
    location: 'Primary', group: 'Unassigned', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'UnManaged', interfaces: 0, discoveredTime: '195 days ago', 
    contactName: '', department: '', category: 'Unknown', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd502', name: 'OPM-RAID2', ipAddress: '10.5.5.10', type: 'Server', vendor: 'NetApp', model: 'E2X00', 
    location: 'DC-01', group: 'RAID', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Critical', interfaces: 0, discoveredTime: '1 year ago', 
    contactName: '', department: '', category: 'RAID', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd503', name: 'OPM-Server42', ipAddress: '10.5.5.100', type: 'Server', vendor: 'net-snmp', model: 'Linux', 
    location: 'Server Room', group: 'Linux', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Critical', interfaces: 5, discoveredTime: '1 year ago', 
    contactName: '', department: 'Finance Team', category: 'Server', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd504', name: 'OPM-Server43', ipAddress: '10.5.5.101', type: 'Server', vendor: 'net-snmp', model: 'Linux', 
    location: 'Server Room', group: 'Linux', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Critical', interfaces: 5, discoveredTime: '1 year ago', 
    contactName: 'Xuang Xing', department: 'NOC', category: 'Server', lastModifiedBy: 'John Doe' 
  },
  { 
    id: 'd505', name: 'OPM-Unknown10', ipAddress: '10.5.5.102', type: 'Switch', vendor: 'Cisco', model: 'Unknown', 
    location: 'Edge', group: 'Network', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Clear', interfaces: 0, discoveredTime: '1 year ago', 
    contactName: '', department: '', category: 'Unknown', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd506', name: 'OPM-Switch4', ipAddress: '10.5.5.103', type: 'Switch', vendor: 'Cisco', model: 'Catalyst 2950', 
    location: 'Floor 1', group: 'Network', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Critical', interfaces: 5, discoveredTime: '1 year ago', 
    contactName: '', department: 'NOC Room', category: 'Switch', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd507', name: 'OPM-WirelessAcc', ipAddress: '10.5.5.104', type: 'Switch', vendor: 'Aruba', model: 'A7280', 
    location: 'Ceiling', group: 'Wireless', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Clear', interfaces: 0, discoveredTime: '2 years ago', 
    contactName: 'Alex Newell', department: 'OPMTopo', category: 'Wireless Access Point', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd508', name: 'OPM-WirelessAcc', ipAddress: '10.5.5.105', type: 'Switch', vendor: 'Aruba', model: 'A7280', 
    location: 'Ceiling', group: 'Wireless', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Clear', interfaces: 0, discoveredTime: '1 year ago', 
    contactName: '', department: 'Maintenance', category: 'Wireless Access Point', lastModifiedBy: 'Admin User' 
  },
  { 
    id: 'd509', name: 'OPM-WirelessAcc', ipAddress: '10.5.5.107', type: 'Switch', vendor: 'Aruba', model: 'A7280', 
    location: 'Ceiling', group: 'Wireless', status: 'Online', lastBackup: 'Never', backupStatus: 'Pending', 
    managedState: 'Approved', healthStatus: 'Trouble', interfaces: 0, discoveredTime: '1 year ago', 
    contactName: '', department: 'OPM Monitor', category: 'Wireless Access Point', lastModifiedBy: 'Admin User' 
  }
];

export const MOCK_TEMPLATES = [
  {
    id: 't1',
    name: 'Standard Core Switch Base',
    category: 'Base Config',
    description: 'Standard hostname, domain, and management settings for core switches.',
    lastModified: '2 hours ago',
    author: 'Admin User',
    config: { hostname: 'CORE-SW-TEMPLATE', domainName: 'corp.cloudguard.io', sshEnabled: true }
  },
  {
    id: 't2',
    name: 'Campus VLAN Standard',
    category: 'VLANs',
    description: 'Default VLANs for campus access layer (Data, Voice, Guest).',
    lastModified: '1 day ago',
    author: 'John Doe',
    config: { vlans: [{ id: 10, name: 'MGMT' }, { id: 20, name: 'DATA' }, { id: 30, name: 'VOICE' }] }
  },
  {
    id: 't3',
    name: 'Secure Access Port',
    category: 'Interfaces',
    description: 'Hardened access port config with Port Security and BPDU Guard.',
    lastModified: '3 days ago',
    author: 'Admin User',
    config: { interfaces: { access: [{ portSecurity: true, bpduGuard: true, portfast: true }] } }
  }
];

export const MOCK_BACKUP_HISTORY: BackupHistoryItem[] = [
  { id: '1', date: '2023-10-25 14:30', device: 'Main-DB-Cluster', type: 'Full', status: 'Success', size: '1.2 TB' },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: '1', timestamp: '2023-10-26 12:45', user: 'admin@cloudguard.io', device: 'Dashboard', action: 'Login', status: 'Success' },
];

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@cloudguard.io', password: 'password123', role: 'Admin', status: 'Active', lastLogin: '2 min ago' },
  { id: '2', name: 'John Doe', email: 'j.doe@cloudguard.io', password: 'password123', role: 'Manager', status: 'Active', lastLogin: '1 hour ago' },
];

export const MOCK_STORAGE: StorageItem[] = [
  { id: '1', name: 'AWS S3 - Standard', usage: 78, total: '10 TB', tier: 'Hot' },
];

export const HEALTH_STATUS_ICON = {
  'Clear': <CheckCircle2 className="text-[#4caf50]" size={16} />,
  'Critical': <XCircle className="text-[#f44336]" size={16} />,
  'Trouble': <AlertCircle className="text-[#ff9800]" size={16} />,
  'UnManaged': <CircleSlash className="text-[#9e9e9e]" size={16} />,
};

export const STATUS_ICON = {
  'Success': <CheckCircle2 className="text-emerald-500" size={16} />,
  'Failure': <XCircle className="text-rose-500" size={16} />,
  'Pending': <Clock className="text-amber-500" size={16} />,
  'In Progress': <Clock className="text-blue-500 animate-spin" size={16} />,
};
