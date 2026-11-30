import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  Layers, 
  Cloud, 
  Infinity as InfinityIcon, 
  Box, 
  Terminal, 
  BarChart2, 
  Shield, 
  Database,
  Cpu,
  X,
  Check
} from 'lucide-react';
import { SkillCategory, SkillTool } from '../types';
import { getCategoryIcon } from './SkillsList';

interface SkillCategoryEditProps {
  category: SkillCategory | null;
  onBack: () => void;
  onSave: (category: SkillCategory) => Promise<void>;
}

export const SkillCategoryEdit: React.FC<SkillCategoryEditProps> = ({
  category,
  onBack,
  onSave,
}) => {
  const isEditing = !!category;

  const [id, setId] = useState(category?.id || `cat-${Date.now()}`);
  const [title, setTitle] = useState(category?.title || '');
  const [shortTitle, setShortTitle] = useState(category?.shortTitle || '');
  const [icon, setIcon] = useState(category?.icon || 'cloud');
  const [description, setDescription] = useState(category?.description || '');
  const [summary, setSummary] = useState(category?.summary || '');
  const [headline, setHeadline] = useState(category?.headline || '');
  const [projectFilterLabel, setProjectFilterLabel] = useState(category?.projectFilterLabel || 'View All Projects');

  // Groups and tools
  const [groups, setGroups] = useState(category?.groups || [
    {
      id: 'default',
      title: 'Core Tools',
      filterLabel: 'Tools',
      subtitle: 'Core technologies and frameworks',
      tools: [],
    },
  ]);

  const [saving, setSaving] = useState(false);

  // Tool modal state
  const [editingTool, setEditingTool] = useState<{
    tool: Partial<SkillTool>;
    groupIndex: number;
    toolIndex: number | null; // null if adding
  } | null>(null);

  // Collect all tools
  const allTools: { tool: SkillTool; groupIndex: number; toolIndex: number }[] = [];
  groups.forEach((g, gIdx) => {
    g.tools?.forEach((t, tIdx) => {
      allTools.push({ tool: t, groupIndex: gIdx, toolIndex: tIdx });
    });
  });

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const catToSave: SkillCategory = {
      id: id || (shortTitle || title).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: title || shortTitle,
      shortTitle: shortTitle || title,
      headline: headline || `${title} Infrastructure & Services`,
      summary: summary || description.slice(0, 50),
      description,
      icon,
      projectFilterLabel,
      groups,
    };
    try {
      await onSave(catToSave);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTool = () => {
    if (!editingTool || !editingTool.tool.name) return;

    const updatedGroups = [...groups];
    const targetGroup = updatedGroups[editingTool.groupIndex || 0];

    const formattedTool: SkillTool = {
      id: editingTool.tool.id || editingTool.tool.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: editingTool.tool.name,
      fullName: editingTool.tool.fullName || editingTool.tool.name,
      shortDesc: editingTool.tool.shortDesc || '',
      serviceRole: editingTool.tool.serviceRole || 'Core Tool',
      icon: editingTool.tool.icon || icon,
      overview: editingTool.tool.overview || '',
      whatIveDone: editingTool.tool.whatIveDone || ['Implemented in production workflows.'],
      keyConcepts: editingTool.tool.keyConcepts || [],
      matchKeys: editingTool.tool.matchKeys || [editingTool.tool.name.toLowerCase()],
    };

    if (editingTool.toolIndex === null) {
      // Adding new tool
      targetGroup.tools = targetGroup.tools || [];
      targetGroup.tools.push(formattedTool);
    } else {
      // Updating tool
      targetGroup.tools[editingTool.toolIndex] = formattedTool;
    }

    setGroups(updatedGroups);
    setEditingTool(null);
  };

  const handleDeleteTool = (groupIndex: number, toolIndex: number) => {
    const updatedGroups = [...groups];
    updatedGroups[groupIndex].tools.splice(toolIndex, 1);
    setGroups(updatedGroups);
  };

  const iconOptions = [
    { id: 'cloud', label: 'Cloud' },
    { id: 'cicd', label: 'CI / CD (Infinity)' },
    { id: 'containers', label: 'Containers (Box)' },
    { id: 'iac', label: 'IaC (Terminal)' },
    { id: 'monitoring', label: 'Monitoring (Chart)' },
    { id: 'security', label: 'Security (Shield)' },
    { id: 'database', label: 'Database' },
    { id: 'cpu', label: 'Compute / CPU' },
  ];

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Skills</span>
        </button>

        <h2 className="text-lg font-bold text-white">
          {isEditing ? 'Edit Category' : 'Add New Category'}
        </h2>

        <div className="w-16"></div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSaveCategory} className="space-y-6">
        
        {/* Category Details Card */}
        <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
            Category Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!shortTitle) setShortTitle(e.target.value);
                }}
                placeholder="e.g. Cloud Platforms"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Icon
              </label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 capitalize"
              >
                {iconOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Experience with major cloud providers and core services."
              className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Tools Section */}
        <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                Tools ({allTools.length})
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setEditingTool({
                  tool: { name: '', whatIveDone: [''] },
                  groupIndex: 0,
                  toolIndex: null,
                })
              }
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold transition-all"
            >
              <Plus size={14} />
              <span>Add Tool</span>
            </button>
          </div>

          {/* Tools List */}
          <div className="space-y-2.5">
            {allTools.length > 0 ? (
              allTools.map(({ tool, groupIndex, toolIndex }) => (
                <div
                  key={tool.id || toolIndex}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#090e17] border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs shrink-0">
                      {tool.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-semibold text-white truncate">
                          {tool.name}
                        </span>
                        {tool.fullName && tool.fullName !== tool.name && (
                          <span className="text-xs text-slate-400 truncate hidden sm:inline">
                            ({tool.fullName})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 truncate">
                        {tool.shortDesc || tool.serviceRole || 'Core tool'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingTool({
                          tool: { ...tool },
                          groupIndex,
                          toolIndex,
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTool(groupIndex, toolIndex)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-500">
                No tools added yet. Click "+ Add Tool" above.
              </div>
            )}
          </div>
        </div>

        {/* Bottom Form Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-300 transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all disabled:opacity-50"
          >
            <Save size={16} />
            <span>{saving ? 'Saving Changes...' : 'Save Changes'}</span>
          </button>
        </div>

      </form>

      {/* Tool Modal (Add / Edit Tool) */}
      {editingTool && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-base font-bold text-white">
                {editingTool.toolIndex === null ? 'Add Tool' : 'Edit Tool'}
              </h4>
              <button
                onClick={() => setEditingTool(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Tool Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingTool.tool.name || ''}
                  onChange={(e) =>
                    setEditingTool({
                      ...editingTool,
                      tool: { ...editingTool.tool, name: e.target.value },
                    })
                  }
                  placeholder="e.g. AWS, Docker, Terraform"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full / Formal Name
                </label>
                <input
                  type="text"
                  value={editingTool.tool.fullName || ''}
                  onChange={(e) =>
                    setEditingTool({
                      ...editingTool,
                      tool: { ...editingTool.tool, fullName: e.target.value },
                    })
                  }
                  placeholder="e.g. Amazon Web Services"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Short Description / Role
                </label>
                <input
                  type="text"
                  value={editingTool.tool.shortDesc || ''}
                  onChange={(e) =>
                    setEditingTool({
                      ...editingTool,
                      tool: { ...editingTool.tool, shortDesc: e.target.value },
                    })
                  }
                  placeholder="e.g. Virtual Servers, Container Platform"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Overview
                </label>
                <textarea
                  rows={2}
                  value={editingTool.tool.overview || ''}
                  onChange={(e) =>
                    setEditingTool({
                      ...editingTool,
                      tool: { ...editingTool.tool, overview: e.target.value },
                    })
                  }
                  placeholder="What this service does in your portfolio..."
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  What I've Done (comma separated or bullet lines)
                </label>
                <textarea
                  rows={3}
                  value={
                    Array.isArray(editingTool.tool.whatIveDone)
                      ? editingTool.tool.whatIveDone.join('\n')
                      : ''
                  }
                  onChange={(e) =>
                    setEditingTool({
                      ...editingTool,
                      tool: {
                        ...editingTool.tool,
                        whatIveDone: e.target.value
                          .split('\n')
                          .filter((l) => l.trim().length > 0),
                      },
                    })
                  }
                  placeholder="Configured multi-AZ clusters\nAutomated deployment via CI/CD"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingTool(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveTool}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950"
              >
                Save Tool
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
