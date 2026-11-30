import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  FolderGit2, 
  CheckCircle2, 
  Clock, 
  Tag, 
  Filter
} from 'lucide-react';
import { ProjectEntry } from '../types';

interface ProjectsListProps {
  projects: ProjectEntry[];
  onAddProject: () => void;
  onEditProject: (project: ProjectEntry) => void;
  onDeleteProject: (slug: string) => void;
}

export const ProjectsList: React.FC<ProjectsListProps> = ({
  projects,
  onAddProject,
  onEditProject,
  onDeleteProject,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Published' | 'Draft'>('All');
  const [deleteConfirmSlug, setDeleteConfirmSlug] = useState<string | null>(null);

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.summary.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.some(c => c.toLowerCase().includes(search.toLowerCase()))) ||
      (p.tools && p.tools.some(t => t.toLowerCase().includes(search.toLowerCase())));

    const currentStatus = p.status || 'Published';
    const matchesStatus = statusFilter === 'All' || currentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search and Filters */}
        <div className="flex flex-1 items-center space-x-3 max-w-lg">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, categories, or tools..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#0f172a] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3.5 py-2.5 bg-[#0f172a] border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 focus:outline-none focus:border-emerald-500 shrink-0"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>

        {/* Add Project Button */}
        <button
          onClick={onAddProject}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all shrink-0"
        >
          <Plus size={16} />
          <span>Add Project</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmSlug && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h4 className="text-lg font-bold text-white mb-2">Delete Project?</h4>
            <p className="text-sm text-slate-400 mb-6">
              Are you sure you want to delete this project? It will be removed from your portfolio projects list.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirmSlug(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeleteProject(deleteConfirmSlug);
                  setDeleteConfirmSlug(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-sm font-bold text-white transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Projects Table Card */}
      <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-[#0c121e]/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-6">Project Title</th>
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Updated</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((p, idx) => {
                  const status = p.status || (idx === 4 ? 'Draft' : 'Published');
                  const categoryName = Array.isArray(p.category) ? p.category[0] || 'DevOps' : p.category || 'DevOps';
                  const updatedText = p.updatedAt || (idx === 0 ? '2 days ago' : idx === 1 ? '5 days ago' : idx === 2 ? '6 days ago' : '1 week ago');

                  return (
                    <tr
                      key={p.slug}
                      className="hover:bg-slate-800/30 transition-colors group"
                    >
                      {/* Project Title */}
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3.5">
                          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                            <FolderGit2 size={18} />
                          </div>
                          <div>
                            <span className="font-bold text-white block group-hover:text-emerald-400 transition-colors">
                              {p.title}
                            </span>
                            <span className="text-xs text-slate-400 line-clamp-1 max-w-sm">
                              {p.summary}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-6">
                        <span className="text-xs font-medium text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60">
                          {categoryName}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6">
                        {status === 'Published' ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/70 text-emerald-400 border border-emerald-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                            Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-950/70 text-amber-400 border border-amber-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5"></span>
                            Draft
                          </span>
                        )}
                      </td>

                      {/* Updated */}
                      <td className="py-4 px-6 text-xs text-slate-400 whitespace-nowrap">
                        {updatedText}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center space-x-1.5">
                          <button
                            onClick={() => onEditProject(p)}
                            title="Edit Project"
                            className="p-2 rounded-lg bg-slate-800/80 hover:bg-emerald-500/15 hover:text-emerald-400 text-slate-400 transition-colors"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmSlug(p.slug)}
                            title="Delete Project"
                            className="p-2 rounded-lg bg-slate-800/80 hover:bg-rose-500/15 hover:text-rose-400 text-slate-400 transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-slate-500">
                    No projects found matching criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
