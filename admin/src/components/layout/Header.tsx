import React, { useState } from 'react';
import { Bell, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  title: string;
  subtitle: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  onRefresh,
  isRefreshing = false,
}) => {
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'Portfolio data synchronized with JSON files', time: 'Just now' },
    { id: 2, text: 'Admin security session initialized', time: '10m ago' },
  ];

  return (
    <header className="h-16 bg-[#0a0f19]/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-20 px-8 flex items-center justify-between">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-lg font-bold text-white flex items-center space-x-2">
          <span>{title}</span>
          <span className="text-slate-500 font-normal hidden sm:inline">—</span>
          <span className="text-xs font-normal text-slate-400 hidden sm:inline">
            {subtitle}
          </span>
        </h1>
        <p className="text-xs text-slate-400 sm:hidden">{subtitle}</p>
      </div>

      {/* Action items */}
      <div className="flex items-center space-x-4">
        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh data from JSON files"
            className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800/80 rounded-xl transition-all"
          >
            <RefreshCw size={17} className={isRefreshing ? 'animate-spin text-emerald-400' : ''} />
          </button>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-colors relative"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-[#0f172a] border border-slate-800 rounded-xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-semibold text-white">Notifications</span>
                <span className="text-[10px] text-emerald-400 font-medium">All caught up</span>
              </div>
              <div className="divide-y divide-slate-800/60 mt-2">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 flex items-start space-x-2.5">
                    <CheckCircle2 size={15} className="text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-200">{n.text}</p>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold flex items-center justify-center text-xs shadow-sm">
          {user?.avatar || 'A'}
        </div>
      </div>
    </header>
  );
};
