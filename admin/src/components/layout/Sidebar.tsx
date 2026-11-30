import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Layers, 
  LayoutDashboard, 
  User, 
  Wrench, 
  Briefcase, 
  Award, 
  FileText, 
  Settings, 
  LogOut,
  Clock,
  ExternalLink
} from 'lucide-react';

export type NavTab = 
  | 'dashboard' 
  | 'profile' 
  | 'skills' 
  | 'projects' 
  | 'experience' 
  | 'certifications' 
  | 'resume' 
  | 'settings';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab }) => {
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile' as NavTab, label: 'Profile', icon: User },
    { id: 'skills' as NavTab, label: 'Skills & Tools', icon: Wrench },
    { id: 'projects' as NavTab, label: 'Projects', icon: Briefcase },
    { id: 'experience' as NavTab, label: 'Experience', icon: Clock },
    { id: 'certifications' as NavTab, label: 'Certifications', icon: Award },
    { id: 'resume' as NavTab, label: 'Resume', icon: FileText },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0a0f19] border-r border-slate-800/80 flex flex-col h-screen fixed left-0 top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Layers className="text-slate-950" size={20} />
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight text-white flex items-center">
              DevOps<span className="text-emerald-400">Admin</span>
            </div>
            <div className="text-[9px] uppercase tracking-wider font-semibold text-slate-400 -mt-0.5">
              Portfolio Management
            </div>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              <Icon
                size={18}
                className={`transition-colors ${
                  isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Quick Portfolio Link */}
      <div className="px-4 py-2">
        <a
          href="http://localhost:4321"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 hover:text-white transition-all group"
        >
          <span className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>View Public Site</span>
          </span>
          <ExternalLink size={13} className="text-slate-400 group-hover:text-emerald-400" />
        </a>
      </div>

      {/* User Footer Profile */}
      <div className="p-3.5 border-t border-slate-800/80 bg-[#070b13]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold flex items-center justify-center text-xs shrink-0">
              {user?.avatar || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {user?.name || 'Admin'}
              </p>
              <p className="text-[11px] text-slate-400 truncate font-mono">
                {user?.email || 'admin@example.com'}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            title="Log Out"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors ml-2 shrink-0"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};
