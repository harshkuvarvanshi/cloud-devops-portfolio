import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Database, 
  RefreshCw, 
  CheckCircle2, 
  Download, 
  Terminal, 
  ShieldCheck, 
  ExternalLink,
  Layers,
  FileCode
} from 'lucide-react';
import { DashboardStats } from '../types';

interface SettingsProps {
  stats: DashboardStats | null;
  onRefreshData: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ stats, onRefreshData }) => {
  const [downloading, setDownloading] = useState(false);

  const handleBackupExport = () => {
    setDownloading(true);
    // Fetch all datasets and download as zip/json backup
    Promise.all([
      fetch('/api/profile').then(r => r.json()),
      fetch('/api/skills').then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/certifications').then(r => r.json()),
      fetch('/api/experience').then(r => r.json()),
    ]).then(([profile, skills, projects, certs, exp]) => {
      const backup = {
        exportedAt: new Date().toISOString(),
        profile,
        skills,
        projects,
        certifications: certs,
        experience: exp
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `devops-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setDownloading(false);
    }).catch(() => {
      setDownloading(false);
    });
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="pb-4 border-b border-slate-800">
        <h2 className="text-lg font-bold text-white">System & Data Settings</h2>
        <p className="text-xs text-slate-400">
          Manage synchronization, export central data backups, and inspect service health.
        </p>
      </div>

      {/* Sync Health Card */}
      <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Database size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Central Data Synchronization</h3>
              <p className="text-xs text-slate-400 font-mono">
                portfolio/src/data/
              </p>
            </div>
          </div>

          <button
            onClick={onRefreshData}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <RefreshCw size={14} className="text-emerald-400" />
            <span>Resync Now</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-[#090e17] border border-slate-800 text-center">
            <span className="text-[11px] text-slate-400 block">Skills Categories</span>
            <span className="text-base font-bold text-white font-mono">{stats?.categoriesCount ?? 8}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090e17] border border-slate-800 text-center">
            <span className="text-[11px] text-slate-400 block">Total Tools</span>
            <span className="text-base font-bold text-cyan-400 font-mono">{stats?.toolsCount ?? 32}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090e17] border border-slate-800 text-center">
            <span className="text-[11px] text-slate-400 block">Projects</span>
            <span className="text-base font-bold text-blue-400 font-mono">{stats?.projectsCount ?? 5}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090e17] border border-slate-800 text-center">
            <span className="text-[11px] text-slate-400 block">Certifications</span>
            <span className="text-base font-bold text-purple-400 font-mono">{stats?.certificationsCount ?? 3}</span>
          </div>
        </div>
      </div>

      {/* Backup and Export Card */}
      <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Download size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Full Backup & Export</h3>
              <p className="text-xs text-slate-400">
                Download a complete JSON snapshot of all your portfolio content and configurations.
              </p>
            </div>
          </div>

          <button
            onClick={handleBackupExport}
            disabled={downloading}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
          >
            <Download size={14} />
            <span>{downloading ? 'Exporting...' : 'Export JSON Backup'}</span>
          </button>
        </div>
      </div>

      {/* DevOps Architecture Card */}
      <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-2">
          <Terminal size={16} />
          <span>DevOps Architecture & GitOps Pipeline</span>
        </h3>

        <div className="p-4 rounded-xl bg-[#090e17] border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
          <div className="text-emerald-400 font-semibold">$ cat pipeline-summary.txt</div>
          <div>• Frontend: Astro SSG + Tailwind CSS</div>
          <div>• Admin Workspace: DevOpsAdmin React + Node.js sync engine</div>
          <div>• Central Source of Truth: portfolio/src/data/*.json</div>
          <div>• Infrastructure as Code: Terraform modules (S3, CloudFront, ACM, Route 53)</div>
          <div>• CI/CD Workflow: GitHub Actions devsecops pipeline (Gitleaks + SonarQube + Trivy)</div>
        </div>
      </div>

    </div>
  );
};
