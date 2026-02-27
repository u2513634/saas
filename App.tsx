
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  Cpu,
  User as UserIcon,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Search,
  UserCog,
  Loader2
} from 'lucide-react';
import { MODULE_CONFIG, INITIAL_ROLE_PERMISSIONS, MOCK_USERS, MOCK_AUDIT_LOGS, MOCK_TEMPLATES } from './constants';
import { Module, User, Role, RolePermissionsMap, AuditLog, SystemSettings, NotificationRule, SecurityProfile, Device, ManagedState } from './types';
import { Dashboard } from './modules/Dashboard';
import { Discovery } from './modules/Discovery';
import { Restore } from './modules/Restore';
import { Backup } from './modules/Backup';
import { Auditing } from './modules/Auditing';
import { Storage } from './modules/Storage';
import { Admin } from './modules/Admin';
import { Inventory } from './modules/Inventory';
import { ConfigWizard } from './modules/ConfigWizard';
import { Login } from './modules/Login';
import { api } from './services/api';

const Toast: React.FC<{ message: string; type: 'success' | 'error'; onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-3 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-4 duration-300 border ${
      type === 'success' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-rose-600 border-rose-500 text-white'
    }`}>
      {type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      <span className="text-sm font-bold">{message}</span>
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100 transition-opacity"><X size={14} /></button>
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => localStorage.getItem('cloudguard_auth') === 'true');
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const savedUser = localStorage.getItem('cloudguard_user');
    return savedUser ? JSON.parse(savedUser) : MOCK_USERS[0];
  });
  const [activeModule, setActiveModule] = useState<Module>(() => (localStorage.getItem('cloudguard_module') as Module) || Module.Dashboard);
  const [rolePermissions, setRolePermissions] = useState<RolePermissionsMap>(() => {
    const savedPerms = localStorage.getItem('cloudguard_permissions');
    if (!savedPerms) return INITIAL_ROLE_PERMISSIONS;
    try {
      const parsed = JSON.parse(savedPerms);
      const merged = { ...INITIAL_ROLE_PERMISSIONS };
      Object.keys(parsed).forEach(role => {
        if (merged[role as Role]) {
          merged[role as Role] = { ...merged[role as Role], ...parsed[role] };
        }
      });
      return merged;
    } catch {
      return INITIAL_ROLE_PERMISSIONS;
    }
  });
  const [users, setUsers] = useState<User[]>(() => {
    const savedUsers = localStorage.getItem('cloudguard_users');
    return savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;
  });
  const [devices, setDevices] = useState<Device[]>([]);
  const [templates, setTemplates] = useState<any[]>(MOCK_TEMPLATES);
  const [isLoadingDevices, setIsLoadingDevices] = useState(true);
  const [wizardInitialData, setWizardInitialData] = useState<any>(null);
  
  const [securityProfiles, setSecurityProfiles] = useState<SecurityProfile[]>(() => {
    const saved = localStorage.getItem('cloudguard_security_profiles');
    return saved ? JSON.parse(saved) : [
      { id: 'sp1', name: 'Core-Infrastructure-SSH', type: 'SSH', description: 'Default SSH credentials', updatedAt: '2 days ago', details: { username: 'admin' } },
      { id: 'sp2', name: 'Edge-Device-SNMP', type: 'SNMPv2', description: 'SNMP community', updatedAt: '5 days ago', details: { community: 'public_ro' } }
    ];
  });
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem('cloudguard_system_settings');
    return saved ? JSON.parse(saved) : { platformName: 'CloudGuard Enterprise', timezone: 'UTC', maintenanceMode: false, normalization: { autoTrim: true, standardizeTimestamps: true, caseInsensitiveSearch: true, schemaEnforcement: false } };
  });
  const [notificationRules, setNotificationRules] = useState<NotificationRule[]>(() => {
    const saved = localStorage.getItem('cloudguard_notification_rules');
    return saved ? JSON.parse(saved) : [
      { id: '1', event: 'Backup Failure', description: 'Job failed.', category: 'Backup', channels: ['Email', 'Push'] },
    ];
  });
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const savedLogs = localStorage.getItem('cloudguard_audit_logs');
    return savedLogs ? JSON.parse(savedLogs) : MOCK_AUDIT_LOGS;
  });
  
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showImpersonate, setShowImpersonate] = useState(false);
  const [isSettingsExpanded, setIsSettingsExpanded] = useState(true);
  const [adminInitialTab, setAdminInitialTab] = useState<string>("Role & Access");

  useEffect(() => {
    const loadData = async () => {
      try {
        const backendDevices = await api.getDevices();
        setDevices(backendDevices);
      } catch (error) {
        showNotification('Failed to sync with backend server', 'error');
      } finally {
        setIsLoadingDevices(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => { localStorage.setItem('cloudguard_module', activeModule); }, [activeModule]);
  useEffect(() => { localStorage.setItem('cloudguard_permissions', JSON.stringify(rolePermissions)); }, [rolePermissions]);
  useEffect(() => { localStorage.setItem('cloudguard_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('cloudguard_system_settings', JSON.stringify(systemSettings)); }, [systemSettings]);
  useEffect(() => { localStorage.setItem('cloudguard_notification_rules', JSON.stringify(notificationRules)); }, [notificationRules]);
  useEffect(() => { localStorage.setItem('cloudguard_audit_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('cloudguard_security_profiles', JSON.stringify(securityProfiles)); }, [securityProfiles]);

  const addAuditLog = (action: string, status: 'Success' | 'Failure', details?: string) => {
    const newLog: AuditLog = { id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toLocaleString(), user: currentUser.email, device: 'Management Portal', action, status, details };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => setToast({ message, type });

  const handleLogout = () => {
    addAuditLog('User Logout', 'Success', `Session terminated by ${currentUser.name}`);
    setIsAuthenticated(false);
    localStorage.removeItem('cloudguard_auth');
    localStorage.removeItem('cloudguard_user');
  };

  const handleLogin = (email: string) => {
    const user = MOCK_USERS.find(u => u.email === email) || MOCK_USERS[0];
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('cloudguard_auth', 'true');
    localStorage.setItem('cloudguard_user', JSON.stringify(user));
    addAuditLog('User Login', 'Success', `Session started for ${user.name}`);
    showNotification(`Welcome back, ${user.name}!`);
  };

  const handleUserSwitch = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('cloudguard_user', JSON.stringify(user));
    addAuditLog('User Session Switched', 'Success', `Session active for ${user.name}`);
    showNotification(`Switched to ${user.role} view`);
  };

  const navigateToAdminWithTab = (tab: string) => {
    setAdminInitialTab(tab);
    setActiveModule(Module.Admin);
  };

  const executeBackup = async (selectedIds: Set<string>) => {
    if (selectedIds.size === 0) return;
    try {
      showNotification(`Triggering manual task for ${selectedIds.size} assets...`);
      for (const id of selectedIds) {
        await api.updateDevice(id, { lastBackup: `Syncing...`, backupStatus: 'In Progress' });
      }
      const updated = await api.getDevices();
      setDevices(updated);
      addAuditLog('On-Demand Operation Executed', 'Success', `Triggered for ${selectedIds.size} assets`);
      showNotification(`Successfully deployed tasks to backend`);
      setActiveModule(Module.Inventory);
    } catch (error) {
      showNotification('Communication error with backend task engine', 'error');
    }
  };

  const updateDeviceManagedState = async (id: string, state: ManagedState, userName: string) => {
    try {
      const updatedDevice = await api.updateDevice(id, { managedState: state, lastModifiedBy: userName });
      setDevices(prev => prev.map(d => d.id === id ? updatedDevice : d));
      addAuditLog('Device Managed State Updated', 'Success', `${updatedDevice.name} marked as ${state} by ${userName}`);
      showNotification(`${updatedDevice.name} has been ${state.toLowerCase()}`);
    } catch (error) {
      showNotification('Failed to persist managed state to server', 'error');
    }
  };

  const deleteDevice = async (id: string) => {
    try {
      await api.deleteDevice(id);
      setDevices(prev => prev.filter(d => d.id !== id));
      addAuditLog('Device Discarded', 'Success', `Device ${id} removed from system`);
      showNotification(`Device discarded successfully`);
    } catch (error) {
      showNotification('Failed to delete device from server', 'error');
    }
  };

  const accessibleModules = useMemo(() => MODULE_CONFIG.filter(mod => rolePermissions[currentUser.role][mod.id as Module]), [currentUser.role, rolePermissions]);

  const renderModule = () => {
    if (isLoadingDevices) {
      return (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Synchronizing with CloudGuard API...</p>
        </div>
      );
    }

    switch (activeModule) {
      case Module.Dashboard: return <Dashboard devices={devices} auditLogs={auditLogs} onNavigate={setActiveModule} />;
      case Module.Inventory: return <Inventory devices={devices} onNavigateToTask={() => setActiveModule(Module.Discovery)} />;
      case Module.ConfigWizard: return <ConfigWizard devices={devices} templates={templates} initialData={wizardInitialData} onNotify={showNotification} />;
      case Module.Backup: return (
        <Backup 
          securityProfiles={securityProfiles} 
          templates={templates}
          setTemplates={setTemplates}
          onUseTemplate={(config) => {
            setWizardInitialData(config);
            setActiveModule(Module.ConfigWizard);
          }}
        />
      );
      case Module.Discovery: return (
        <Discovery 
          devices={devices} 
          securityProfiles={securityProfiles} 
          currentUser={currentUser} 
          onExecuteBackup={executeBackup} 
          onUpdateDeviceManagedState={updateDeviceManagedState} 
          onDeleteDevice={deleteDevice}
          onNavigateToAdminTab={navigateToAdminWithTab}
        />
      );
      case Module.Restore: return <Restore />;
      case Module.Auditing: return <Auditing auditLogs={auditLogs} />;
      case Module.Storage: return <Storage />;
      case Module.Admin: return (
        <Admin 
          permissions={rolePermissions} 
          users={users} 
          systemSettings={systemSettings} 
          notificationRules={notificationRules} 
          securityProfiles={securityProfiles} 
          initialTab={adminInitialTab}
          onUpdateSecurityProfiles={setSecurityProfiles} 
          onUpdateSystemSettings={setLocalSystem => { setSystemSettings(setLocalSystem); addAuditLog('System Settings Updated', 'Success'); showNotification('Settings deployed'); }} 
          onUpdateNotificationRules={setLocalNotifications => { setNotificationRules(setLocalNotifications); showNotification('Notifications updated'); }} 
          onUpdateUsers={setUsers} 
          onUpdatePermissions={setRolePermissions} 
          onAddLog={addAuditLog}
          onNotify={showNotification}
        />
      );
      default: return <Dashboard auditLogs={auditLogs} onNavigate={setActiveModule} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-400 transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold"><Cpu size={20} /></div>
            <span className="text-white font-bold text-lg tracking-tight">CloudGuard</span>
          </div>
          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 no-scrollbar">
            <p className="px-2 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">General</p>
            {accessibleModules.filter(m => m.group === 'main').map((mod) => (
              <button key={mod.id} onClick={() => { setActiveModule(mod.id as Module); if (window.innerWidth < 1024) setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeModule === mod.id ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-800 hover:text-slate-200'}`}>
                {mod.icon} {mod.label}
              </button>
            ))}
            <div className="pt-6">
              <button onClick={() => setIsSettingsExpanded(!isSettingsExpanded)} className="w-full flex items-center justify-between px-2 pb-2 group">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-300 transition-colors">Setting</span>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${isSettingsExpanded ? '' : '-rotate-90'}`} />
              </button>
              {isSettingsExpanded && (
                <div className="space-y-1 animate-in slide-in-from-top-2 duration-300">
                  {accessibleModules.some(m => m.id === Module.Discovery) && (
                    <button onClick={() => { setActiveModule(Module.Discovery); if (window.innerWidth < 1024) setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeModule === Module.Discovery ? 'bg-indigo-600/20 text-indigo-400 font-bold' : 'hover:bg-slate-800 hover:text-slate-200'}`}><Search size={20} /> Discovery</button>
                  )}
                  {accessibleModules.some(m => m.id === Module.Admin) && (
                    <button onClick={() => { setAdminInitialTab("Role & Access"); setActiveModule(Module.Admin); if (window.innerWidth < 1024) setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${activeModule === Module.Admin ? 'bg-indigo-600/20 text-indigo-400 font-bold' : 'hover:bg-slate-800 hover:text-slate-200'}`}><UserCog size={20} /> Administrator</button>
                  )}
                </div>
              )}
            </div>
          </nav>
          <div className="p-4 border-t border-slate-800">
            <button onClick={() => setShowImpersonate(!showImpersonate)} className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-800 transition-colors">
               <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 overflow-hidden shrink-0"><img src={`https://picsum.photos/32/32?random=${currentUser.id}`} alt="Avatar" /></div>
               <div className="flex-1 min-w-0 text-left"><p className="text-xs font-bold text-slate-200 truncate">{currentUser.name}</p><p className="text-[10px] text-indigo-400 font-bold uppercase">{currentUser.role}</p></div>
               <ChevronDown size={14} className={`transition-transform ${showImpersonate ? 'rotate-180' : ''}`} />
            </button>
            {showImpersonate && (
              <div className="absolute bottom-full left-0 w-full mb-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-2 z-50 animate-in slide-in-from-bottom-2">
                 {MOCK_USERS.map(user => (
                   <button key={user.id} onClick={() => { handleUserSwitch(user); setShowImpersonate(false); }} className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs hover:bg-slate-700 ${currentUser.id === user.id ? 'text-indigo-400 font-bold' : 'text-slate-300'}`}><UserIcon size={12} /> <span className="flex-1 text-left">{user.name}</span></button>
                 ))}
                 <div className="h-px bg-slate-700 my-1 mx-2" /><button onClick={handleLogout} className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition-colors font-bold"><LogOut size={12} /> Sign Out</button>
              </div>
            )}
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between z-30">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg">{isSidebarOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg relative"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span></button>
            <button onClick={handleLogout} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"><LogOut size={20} /></button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 md:p-8"><div className="max-w-7xl mx-auto">{renderModule()}</div></div>
      </main>
    </div>
  );
};

export default App;
