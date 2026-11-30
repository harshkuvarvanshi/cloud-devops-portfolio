import React from 'react';
import { 
  Layers, 
  Wrench, 
  Briefcase, 
  Award, 
  User, 
  PlusCircle, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2,
  FileCode,
  Sparkles
} from 'lucide-react';
import { DashboardStats, ActivityItem } from '../types';
import { NavTab } from '../components/layout/Sidebar';

interface DashboardProps {
  stats: DashboardStats | null;
  loading: boolean;
  onNavigate: (tab: NavTab, subAction?: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, loading, onNavigate }) => {
  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 4 Stat Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Skill Categories */}
        <div 
          onClick={() => onNavigate('skills')}
          className="bg-[#0f172a]/90 border border-slate-800 hover:border-emerald-500/40 p-6 rounded-2xl shadow-xl hover:shadow-emerald-500/10 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <Layers size={22} />
            </div>
            <span className="text-xs font-semibold text-emerald-400 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              Manage <ArrowUpRight size={14} className="ml-0.5" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : (stats?.categoriesCount ?? 8)}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Skill Categories
            </div>
          </div>
        </div>

        {/* Card 2: Tools */}
        <div 
          onClick={() => onNavigate('skills')}
          className="bg-[#0f172a]/90 border border-slate-800 hover:border-cyan-500/40 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/10 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Wrench size={22} />
            </div>
            <span className="text-xs font-semibold text-cyan-400 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ArrowUpRight size={14} className="ml-0.5" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : (stats?.toolsCount ?? 32)}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Tools & Services
            </div>
          </div>
        </div>

        {/* Card 3: Projects */}
        <div 
          onClick={() => onNavigate('projects')}
          className="bg-[#0f172a]/90 border border-slate-800 hover:border-blue-500/40 p-6 rounded-2xl shadow-xl hover:shadow-blue-500/10 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
              <Briefcase size={22} />
            </div>
            <span className="text-xs font-semibold text-blue-400 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              View <ArrowUpRight size={14} className="ml-0.5" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : (stats?.projectsCount ?? 5)}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Portfolio Projects
            </div>
          </div>
        </div>

        {/* Card 4: Certifications */}
        <div 
          onClick={() => onNavigate('certifications')}
          className="bg-[#0f172a]/90 border border-slate-800 hover:border-purple-500/40 p-6 rounded-2xl shadow-xl hover:shadow-purple-500/10 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <Award size={22} />
            </div>
            <span className="text-xs font-semibold text-purple-400 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              View <ArrowUpRight size={14} className="ml-0.5" />
            </span>
          </div>
          <div className="mt-5">
            <div className="text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : (stats?.certificationsCount ?? 3)}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
              Certifications
            </div>
          </div>
        </div>

      </div>

      {/* Middle Row: Quick Actions & Recent Changes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Quick Actions (5 cols) */}
        <div className="lg:col-span-5 bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
              <Sparkles size={18} className="text-emerald-400" />
              <span>Quick Actions</span>
            </h3>

            <div className="grid grid-cols-2 gap-3.5">
              {/* Action 1 */}
              <button
                onClick={() => onNavigate('profile')}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#090e17] border border-slate-800/80 hover:border-emerald-500/40 hover:bg-slate-800/40 text-slate-300 hover:text-white transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                  <User size={18} />
                </div>
                <span className="text-xs font-semibold">Update Profile</span>
              </button>

              {/* Action 2 */}
              <button
                onClick={() => onNavigate('skills')}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#090e17] border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-800/40 text-slate-300 hover:text-white transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-2 group-hover:scale-110 transition-transform">
                  <Wrench size={18} />
                </div>
                <span className="text-xs font-semibold">Manage Skills</span>
              </button>

              {/* Action 3 */}
              <button
                onClick={() => onNavigate('projects', 'add')}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#090e17] border border-slate-800/80 hover:border-blue-500/40 hover:bg-slate-800/40 text-slate-300 hover:text-white transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                  <PlusCircle size={18} />
                </div>
                <span className="text-xs font-semibold">Add Project</span>
              </button>

              {/* Action 4 */}
              <button
                onClick={() => onNavigate('certifications', 'add')}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#090e17] border border-slate-800/80 hover:border-purple-500/40 hover:bg-slate-800/40 text-slate-300 hover:text-white transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2 group-hover:scale-110 transition-transform">
                  <Award size={18} />
                </div>
                <span className="text-xs font-semibold">Add Certification</span>
              </button>
            </div>
          </div>

          {/* Sync indicator */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Central JSON sync active</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              portfolio/src/data/*.json
            </span>
          </div>
        </div>

        {/* Recent Changes (7 cols) */}
        <div className="lg:col-span-7 bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Clock size={18} className="text-slate-400" />
                <span>Recent Changes</span>
              </h3>
              <button 
                onClick={() => onNavigate('settings')}
                className="text-xs font-medium text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 transition-colors"
              >
                <span>View All</span>
                <ArrowUpRight size={13} />
              </button>
            </div>

            <div className="divide-y divide-slate-800/70">
              {stats?.recentChanges && stats.recentChanges.length > 0 ? (
                stats.recentChanges.map((change) => (
                  <div key={change.id} className="py-3 flex items-center justify-between group">
                    <div className="flex items-center space-x-3.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-800/80 flex items-center justify-center text-slate-300 group-hover:text-emerald-400 transition-colors">
                        {change.type === 'skills' && <Wrench size={15} />}
                        {change.type === 'projects' && <FileCode size={15} />}
                        {change.type === 'profile' && <User size={15} />}
                        {change.type === 'certifications' && <Award size={15} />}
                        {change.type === 'upload' && <CheckCircle2 size={15} />}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                          {change.action} <span className="font-normal text-slate-400">({change.detail})</span>
                        </p>
                        <span className="text-[11px] text-slate-400">
                          {formatTime(change.timestamp)}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-800/40 px-2 py-0.5 rounded border border-slate-700/40">
                      {change.type}
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-xs text-slate-500">
                  No recent changes recorded yet.
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Audit trail auto-logged on save</span>
            <span className="text-emerald-400 font-mono text-[11px]">Status: Online</span>
          </div>
        </div>

      </div>

      {/* Bottom Info Banner: Data Flow & Architecture reminder */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/30 via-slate-900 to-slate-900 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-white">Central Data Pipeline:</span> All updates through DevOpsAdmin immediately reflect on your portfolio site and are version-controlled in <span className="font-mono text-emerald-400">portfolio/src/data/</span>.
          </div>
        </div>
        <button
          onClick={() => onNavigate('settings')}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors shrink-0"
        >
          View System Status
        </button>
      </div>

    </div>
  );
};
