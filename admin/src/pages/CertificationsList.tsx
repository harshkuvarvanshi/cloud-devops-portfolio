import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  ExternalLink, 
  CheckCircle2, 
  X,
  ShieldCheck
} from 'lucide-react';
import { CertificationEntry } from '../types';

interface CertificationsListProps {
  certifications: CertificationEntry[];
  onSave: (certs: CertificationEntry[]) => Promise<void>;
}

export const CertificationsList: React.FC<CertificationsListProps> = ({
  certifications,
  onSave,
}) => {
  const [list, setList] = useState<CertificationEntry[]>(certifications);
  const [editingCert, setEditingCert] = useState<{
    cert: CertificationEntry;
    index: number | null;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setList(certifications);
  }, [certifications]);

  const handleOpenAdd = () => {
    setEditingCert({
      cert: {
        title: '',
        issuer: 'Amazon Web Services',
        code: 'SAA-C03',
        status: 'Active',
        credentialUrl: '',
      },
      index: null,
    });
  };

  const handleSaveModal = async () => {
    if (!editingCert || !editingCert.cert.title) return;
    const updated = [...list];
    if (editingCert.index === null) {
      updated.push(editingCert.cert);
    } else {
      updated[editingCert.index] = editingCert.cert;
    }
    setList(updated);
    setEditingCert(null);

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
          <h2 className="text-lg font-bold text-white">Certifications</h2>
          <p className="text-xs text-slate-400">
            Manage your verified cloud and DevOps credentials.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all"
        >
          <Plus size={16} />
          <span>Add Certification</span>
        </button>
      </div>

      {/* Certifications List */}
      <div className="space-y-3.5">
        {list.map((cert, index) => (
          <div
            key={index}
            className="p-5 rounded-2xl bg-[#0f172a]/90 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center space-x-4 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                <Award size={22} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-bold text-white truncate">
                    {cert.title}
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full shrink-0">
                    {cert.status || 'Active'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {cert.issuer} {cert.code && `• ${cert.code}`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => setEditingCert({ cert: { ...cert }, index })}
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
        ))}
      </div>

      {/* Modal */}
      {editingCert && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-base font-bold text-white">
                {editingCert.index === null ? 'Add Certification' : 'Edit Certification'}
              </h4>
              <button
                onClick={() => setEditingCert(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Certification Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingCert.cert.title}
                  onChange={(e) =>
                    setEditingCert({
                      ...editingCert,
                      cert: { ...editingCert.cert, title: e.target.value },
                    })
                  }
                  placeholder="AWS Certified Solutions Architect – Associate"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Issuer Organization
                </label>
                <input
                  type="text"
                  value={editingCert.cert.issuer}
                  onChange={(e) =>
                    setEditingCert({
                      ...editingCert,
                      cert: { ...editingCert.cert, issuer: e.target.value },
                    })
                  }
                  placeholder="Amazon Web Services"
                  className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Exam / Code
                  </label>
                  <input
                    type="text"
                    value={editingCert.cert.code}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        cert: { ...editingCert.cert, code: e.target.value },
                      })
                    }
                    placeholder="SAA-C03"
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={editingCert.cert.status}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        cert: { ...editingCert.cert, status: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Active">Active</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingCert(null)}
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
