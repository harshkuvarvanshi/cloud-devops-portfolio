import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Cloud, 
  Infinity as InfinityIcon, 
  Box, 
  Terminal, 
  BarChart2, 
  Shield, 
  Cpu, 
  Layers, 
  Edit3, 
  Trash2, 
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  Database
} from 'lucide-react';
import { SkillCategory, SkillTool } from '../types';

interface SkillsListProps {
  categories: SkillCategory[];
  onAddCategory: () => void;
  onEditCategory: (category: SkillCategory) => void;
  onDeleteCategory: (categoryId: string) => void;
}

export const getCategoryIcon = (iconName: string) => {
  const map: Record<string, any> = {
    cloud: Cloud,
    cicd: InfinityIcon,
    infinity: InfinityIcon,
    containers: Box,
    box: Box,
    iac: Terminal,
    terminal: Terminal,
    monitoring: BarChart2,
    observability: BarChart2,
    security: Shield,
    cpu: Cpu,
    database: Database,
  };
  return map[iconName?.toLowerCase()] || Layers;
};

export const SkillsList: React.FC<SkillsListProps> = ({
  categories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}) => {
  const [search, setSearch] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredCategories = categories.filter((c) => {
    const titleMatch = (c.title || c.shortTitle || '').toLowerCase().includes(search.toLowerCase());
    const descMatch = (c.description || '').toLowerCase().includes(search.toLowerCase());
    const toolsMatch = c.groups?.some((g) =>
      g.tools?.some((t) => t.name.toLowerCase().includes(search.toLowerCase()))
    );
    return titleMatch || descMatch || toolsMatch;
  });

  const getToolsSummary = (category: SkillCategory) => {
    const tools: string[] = [];
    category.groups?.forEach((g) => {
      g.tools?.forEach((t) => tools.push(t.name));
    });
    return {
      count: tools.length,
      sample: tools.slice(0, 5).join(', ') + (tools.length > 5 ? ', ...' : ''),
    };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search size={16} />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories or tools..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0f172a] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Add Category Button */}
        <button
          onClick={onAddCategory}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all shrink-0"
        >
          <Plus size={16} />
          <span>Add Category</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h4 className="text-lg font-bold text-white mb-2">Delete Skill Category?</h4>
            <p className="text-sm text-slate-400 mb-6">
              Are you sure you want to remove this category and all associated tools? This change will update central data files.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeleteCategory(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-sm font-bold text-white transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Cards List */}
      <div className="space-y-4">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            const { count, sample } = getToolsSummary(category);

            return (
              <div
                key={category.id}
                className="bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 shadow-lg transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center space-x-4 min-w-0">
                  {/* Category Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#141e30] border border-slate-700/60 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 group-hover:border-emerald-500/40 transition-all">
                    <Icon size={22} />
                  </div>

                  {/* Title and summary */}
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-base font-bold text-white truncate">
                        {category.title || category.shortTitle}
                      </h3>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full shrink-0">
                        {count} tools
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1 truncate">
                      {count} tools — {sample || category.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => onEditCategory(category)}
                    title="Edit Category & Tools"
                    className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-emerald-500/15 hover:text-emerald-400 text-slate-400 transition-all"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(category.id)}
                    title="Delete Category"
                    className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-rose-500/15 hover:text-rose-400 text-slate-400 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center bg-[#0f172a]/40 border border-slate-800/60 rounded-2xl">
            <p className="text-slate-400 text-sm">No skill categories match your search.</p>
          </div>
        )}
      </div>

    </div>
  );
};
