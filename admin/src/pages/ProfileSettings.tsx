import React, { useState, useEffect } from 'react';
import { 
  Save, 
  User, 
  Mail, 
  Github, 
  Linkedin, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  Award,
  Layers
} from 'lucide-react';
import { ProfileInfo } from '../types';

interface ProfileSettingsProps {
  profile: ProfileInfo | null;
  onSave: (updatedProfile: ProfileInfo) => Promise<void>;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<ProfileInfo>(() => {
    return profile || {
      brandName: 'Harsh Kuvarvanshi',
      initials: 'HK',
      siteTitle: 'Cloud & DevOps Engineer Portfolio | Harsh Kuvarvanshi',
      siteDescription: 'Cloud & DevOps engineer designing secure, automated cloud platforms with AWS, Terraform, Kubernetes, and DevSecOps pipelines.',
      eyebrow: 'AWS · Terraform · Kubernetes · CI/CD',
      headlineTop: 'Cloud & DevOps Engineer',
      headlineAccent: 'I ship infrastructure that stays up.',
      subheadline: 'I design secure, automated cloud platforms: Terraform modules, Kubernetes clusters and pipelines that deploy safely many times a day.',
      bio: [
        'I am a Software Engineer I passionate about Cloud Computing, DevOps, and building reliable technology solutions.',
        'With hands-on experience in AWS, Terraform, Docker, Jenkins, GitHub Actions, and Linux, I focus on automation, deployment workflows, and reliability.'
      ],
      stats: [
        { value: '5+', label: 'Projects shipped' },
        { value: '20+', label: 'Tools used' },
        { value: '3+', label: 'Certifications' }
      ],
      metaCards: [
        { label: 'Role', value: 'Software Engineer I' },
        { label: 'Company', value: 'Zimetrics Technologies' },
        { label: 'Experience', value: '3+ years' },
        { label: 'Focus', value: 'AWS, IaC, CI/CD' }
      ],
      pipelineFile: 'deploy-portfolio.yml',
      pipelineSteps: [],
      resumePath: '/resume.pdf',
      contact: {
        availabilityBadge: 'Available for opportunities',
        availabilityText: 'Looking for Cloud, Platform, or DevSecOps roles focused on AWS, Terraform, Kubernetes, and automated delivery.',
        email: 'alex@example.com',
        githubUrl: 'https://github.com/harshkuvarvanshi?tab=repositories',
        githubHandle: 'github.com/harshkuvarvanshi',
        linkedinUrl: 'https://www.linkedin.com/in/harsh-k-8b491b24b',
        linkedinHandle: 'linkedin.com/in/harsh-k-8b491b24b'
      },
      footerTagline: 'Built with Astro & deployed via Terraform + GitHub Actions'
    };
  });

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  const [saving, setSaving] = useState(false);
  const [bioText, setBioText] = useState(() => {
    return Array.isArray(profile?.bio) ? profile.bio.join('\n\n') : '';
  });

  useEffect(() => {
    if (profile?.bio) {
      setBioText(profile.bio.join('\n\n'));
    }
  }, [profile?.bio]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const updatedProfile: ProfileInfo = {
      ...formData,
      bio: bioText
        .split('\n\n')
        .map((p) => p.trim())
        .filter((p) => p.length > 0),
    };

    try {
      await onSave(updatedProfile);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white">Profile & Site Settings</h2>
          <p className="text-xs text-slate-400">
            Update your personal info, headline, contact channels, and portfolio metadata.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all disabled:opacity-50"
        >
          <Save size={16} />
          <span>{saving ? 'Saving...' : 'Save Changes'}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Profile Card & Avatar */}
        <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 border-b border-slate-800/80">
            {/* Avatar Circle */}
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 text-emerald-400 font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/10">
              {formData.initials || formData.brandName?.[0] || 'A'}
            </div>

            <div className="space-y-1 text-center sm:text-left flex-1">
              <h3 className="text-base font-bold text-white">
                {formData.brandName || 'Alex DevOps'}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {formData.headlineTop || 'Cloud & DevOps Engineer'}
              </p>
              <div className="pt-2 flex flex-wrap gap-2 justify-center sm:justify-start">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>{formData.contact?.availabilityBadge || 'Available for opportunities'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Form Fields: Basic Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.brandName}
                onChange={(e) =>
                  setFormData({ ...formData, brandName: e.target.value })
                }
                placeholder="Alex DevOps"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Initials
              </label>
              <input
                type="text"
                value={formData.initials}
                onChange={(e) =>
                  setFormData({ ...formData, initials: e.target.value })
                }
                placeholder="AD"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Headline / Role Title *
              </label>
              <input
                type="text"
                required
                value={formData.headlineTop}
                onChange={(e) =>
                  setFormData({ ...formData, headlineTop: e.target.value })
                }
                placeholder="Cloud & DevOps Engineer"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Headline Accent / Catchphrase
              </label>
              <input
                type="text"
                value={formData.headlineAccent}
                onChange={(e) =>
                  setFormData({ ...formData, headlineAccent: e.target.value })
                }
                placeholder="I ship infrastructure that stays up."
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Subheadline & Bio */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Subheadline / Elevator Pitch
            </label>
            <input
              type="text"
              value={formData.subheadline}
              onChange={(e) =>
                setFormData({ ...formData, subheadline: e.target.value })
              }
              placeholder="I design secure, automated cloud platforms..."
              className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Bio (Paragraphs separated by a blank line)
            </label>
            <textarea
              rows={5}
              value={bioText}
              onChange={(e) => setBioText(e.target.value)}
              placeholder="I design and build scalable, secure, and automated cloud infrastructure..."
              className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 leading-relaxed"
            />
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
            Contact & Social Profiles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Contact Email *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  required
                  value={formData.contact?.email || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      contact: { ...formData.contact, email: e.target.value },
                    })
                  }
                  placeholder="alex@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Availability Badge Text
              </label>
              <input
                type="text"
                value={formData.contact?.availabilityBadge || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contact: {
                      ...formData.contact,
                      availabilityBadge: e.target.value,
                    },
                  })
                }
                placeholder="Available for opportunities"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                GitHub Profile URL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Github size={16} />
                </div>
                <input
                  type="url"
                  value={formData.contact?.githubUrl || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      contact: { ...formData.contact, githubUrl: e.target.value },
                    })
                  }
                  placeholder="https://github.com/username"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                LinkedIn Profile URL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Linkedin size={16} />
                </div>
                <input
                  type="url"
                  value={formData.contact?.linkedinUrl || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      contact: { ...formData.contact, linkedinUrl: e.target.value },
                    })
                  }
                  placeholder="https://linkedin.com/in/username"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Site Metadata & SEO */}
        <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
            Site Metadata & Footer
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Website Meta Title
              </label>
              <input
                type="text"
                value={formData.siteTitle}
                onChange={(e) =>
                  setFormData({ ...formData, siteTitle: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Footer Tagline
              </label>
              <input
                type="text"
                value={formData.footerTagline}
                onChange={(e) =>
                  setFormData({ ...formData, footerTagline: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all disabled:opacity-50"
          >
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
