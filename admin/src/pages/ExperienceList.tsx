import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Plus, 
  Edit3, 
  Trash2, 
  Clock, 
  Building2, 
  MapPin, 
  X 
} from 'lucide-react';
import { ExperienceEntry } from '../types';

interface ExperienceListProps {
  experiences: ExperienceEntry[];
  onSave: (exp: ExperienceEntry[]) => Promise<void>;
}

export const ExperienceList: React.FC<ExperienceListProps> = ({
  experiences,
  onSave,
}) => {
  const [list, setList] = useState<ExperienceEntry[]>(experiences);
  const [editingExp, setEditingExp] = useState<{
    entry: ExperienceEntry;
    index: number | null;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setList(experiences);
  }, [experiences]);

  const handleOpenAdd = () => {
    setEditingExp({
      entry: {
        role: '',
        company: '',
        period: 'Current',
        location: 'Remote',
        summary: '',
        highlights: [''],
        tags: ['AWS', 'Terraform', 'CI/CD'],
      },
      index: null,
    });
  };

  const handleSaveModal = async () => {
    if (!editingExp || !editingExp.entry.role) return;
    const updated = [...list];
    if (editingExp.index === null) {
      updated.push(editingExp.entry);
    } else {
      updated[editingExp.index] = editingExp.entry;
    }
    setList(updated);
    setEditingExp(null);

    setSaving(true);
    try {
      await onSave(updated);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (index: number) => {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
    setSaving(true);
    try {
      await onSave(updated);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white">Experience & Work History</h2>
          <p className="text-xs text-slate-400">
            Manage your past and present engineering roles.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all"
        >
          <Plus size={16} />
          <span>Add Experience</span>
        </button>
      </div>

      {/* List */}
      <div className="space-y-4">
        {list.map((exp, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700 transition-all space-y-4 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Building2 size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {exp.role} <span className="text-slate-400 font-normal">at</span> {exp.company}
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center space-x-1">
                      <Clock size={12} className="text-emerald-400" />
                      <span>{exp.period}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <MapPin size={12} />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 shrink-0">
                <button
                  onClick={() => setEditingExp({ entry: { ...exp }, index })}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-emerald-500/15 hover:text-emerald-400 text-slate-400 transition-colors"
                >
                  <Edit3 size={15} />
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-500/15 hover:text-rose-400 text-slate-400 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {exp.summary}
            </p>

            {/* Highlights */}
            {exp.highlights && exp.highlights.length > 0 && (
              <ul className="space-y-1.5 pl-4 border-l border-slate-800 text-xs text-slate-400">
                {exp.highlights.map((h, i) => (
                  <li key={i}>• {h}</li>
                ))}
              </ul>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {exp.tags?.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-700/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingExp && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-base font-bold text-white">
                {editingExp.index === null ? 'Add Experience' : 'Edit Experience'}
              </h4>
              <button
                onClick={() => setEditingExp(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingExp.entry.role}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        entry: { ...editingExp.entry, role: e.target.value },
                      })
                    }
                    placeholder="Software Engineer I"
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingExp.entry.company}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        entry: { ...editingExp.entry, company: e.target.value },
                      })
                    }
                    placeholder="Zimetrics Technologies"
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Period
                  </label>
                  <input
                    type="text"
                    value={editingExp.entry.period}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        entry: { ...editingExp.entry, period: e.target.value },
                      })
                    }
                    placeholder="2023 – Present"
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editingExp.entry.location}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        entry: { ...editingExp.entry, location: e.target.value },
                      })
                    }
                    placeholder="India / Remote"
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Summary
                </label>
                <textarea
                  rows={2}
                  value={editingExp.entry.summary}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      entry: { ...editingExp.entry, summary: e.target.value },
                    })
                  }
                  placeholder="Summary of responsibilities and achievements..."
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Highlights (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={editingExp.entry.highlights?.join('\n')}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      entry: {
                        ...editingExp.entry,
                        highlights: e.target.value
                          .split('\n')
                          .filter((l) => l.trim().length > 0),
                      },
                    })
                  }
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingExp(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveModal}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
