import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  Upload, 
  Trash2, 
  Plus, 
  ExternalLink,
  Github,
  CheckCircle2,
  Box,
  Layers,
  FileText
} from 'lucide-react';
import { ProjectEntry, ProjectMetric, ProjectSection } from '../types';

interface ProjectEditProps {
  project: ProjectEntry | null;
  onBack: () => void;
  onSave: (project: ProjectEntry) => Promise<void>;
}

type TabType = 'basic' | 'details' | 'tech' | 'media';

export const ProjectEdit: React.FC<ProjectEditProps> = ({
  project,
  onBack,
  onSave,
}) => {
  const isEditing = !!project;
  const [activeTab, setActiveTab] = useState<TabType>('basic');
  const [saving, setSaving] = useState(false);

  // Basic Info Form State
  const [slug, setSlug] = useState(project?.slug || `proj-${Date.now()}`);
  const [title, setTitle] = useState(project?.title || '');
  const [category, setCategory] = useState(
    Array.isArray(project?.category) && project.category.length > 0 
      ? project.category[0] 
      : 'DevOps'
  );
  const [status, setStatus] = useState<'Published' | 'Draft'>(project?.status || 'Published');
  const [summary, setSummary] = useState(project?.summary || '');
  const [featured, setFeatured] = useState(project?.featured ?? true);
  const [order, setOrder] = useState(project?.order ?? 1);
  const [architectureImage, setArchitectureImage] = useState(
    project?.architectureImage || '/images/architecture/aws-terraform.svg'
  );

  // Details Tab Form State
  const [overview, setOverview] = useState(
    project?.sections?.find(s => s.heading.toLowerCase().includes('overview'))?.paragraphs?.[0] ||
    project?.summary ||
    ''
  );
  const [highlights, setHighlights] = useState<string[]>(() => {
    const sec = project?.sections?.find(s => s.heading.toLowerCase().includes('architecture') || s.heading.toLowerCase().includes('highlight'));
    return sec?.items?.map(i => `${i.label ? i.label + ': ' : ''}${i.text}`) || [
      'Multi-AZ VPC with public and private subnets',
      'Least-privilege security groups and automated ingress',
      'Reusable versioned modules with remote S3 state'
    ];
  });
  const [outcomes, setOutcomes] = useState<string[]>(() => {
    const sec = project?.sections?.find(s => s.heading.toLowerCase().includes('outcome'));
    return sec?.items?.map(i => i.text) || [
      'Reduced environment bootstrap time from days to under 8 minutes.',
      '100% automated deployment pipelines with zero downtime.'
    ];
  });
  const [metrics, setMetrics] = useState<ProjectMetric[]>(
    project?.metrics || [
      { label: 'Provision time', value: '< 8 min' },
      { label: 'Availability Zones', value: '3 AZs' },
      { label: 'Drift checks', value: 'Automated' }
    ]
  );

  // Tech Stack State
  const [toolsInput, setToolsInput] = useState(
    project?.tools ? project.tools.join(', ') : 'Terraform, AWS, Kubernetes, Docker, GitHub Actions'
  );
  const [tagsInput, setTagsInput] = useState(
    project?.tags ? project.tags.join(', ') : 'DevOps, CI/CD, Cloud, IaC'
  );

  // Media Tab State
  const [repoUrl, setRepoUrl] = useState(
    project?.repoUrl || 'https://github.com/your-username/devops-pipeline'
  );
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl || '');

  // File upload simulation/handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Use FormData to upload to backend /api/upload
    const formData = new FormData();
    formData.append('file', file);

    fetch('/api/upload', {
      method: 'POST',
      body: formData,
    })
      .then(r => r.json())
      .then(data => {
        if (data.success && data.url) {
          setArchitectureImage(data.url);
        }
      })
      .catch(err => {
        console.error('Upload error:', err);
        // Fallback local object URL
        setArchitectureImage(URL.createObjectURL(file));
      });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const parsedTools = toolsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const parsedTags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    // Build standard sections array
    const sections: ProjectSection[] = [
      {
        heading: 'Overview',
        paragraphs: [overview || summary]
      },
      {
        heading: 'Architecture Highlights',
        listStyle: 'bullet',
        items: highlights.map(h => {
          if (h.includes(':')) {
            const parts = h.split(':');
            return { label: parts[0].trim(), text: parts.slice(1).join(':').trim() };
          }
          return { text: h };
        })
      },
      {
        heading: 'Key Outcomes',
        listStyle: 'bullet',
        items: outcomes.map(o => ({ text: o }))
      }
    ];

    const projectToSave: ProjectEntry = {
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title,
      summary,
      category: [category],
      tags: parsedTags,
      tools: parsedTools,
      featured,
      order,
      status,
      updatedAt: 'Just now',
      architectureImage,
      repoUrl,
      liveUrl,
      metrics,
      sections
    };

    try {
      await onSave(projectToSave);
    } finally {
      setSaving(false);
    }
  };

  const categoryOptions = [
    'DevOps',
    'Cloud',
    'AWS',
    'IaC',
    'Observability',
    'Security',
    'Kubernetes'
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
          <span>Back to Projects</span>
        </button>

        <h2 className="text-lg font-bold text-white">
          {isEditing ? 'Edit Project' : 'Add New Project'}
        </h2>

        <div className="w-16"></div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-px">
        {[
          { id: 'basic' as TabType, label: 'Basic Info' },
          { id: 'details' as TabType, label: 'Details' },
          { id: 'tech' as TabType, label: 'Tech Stack' },
          { id: 'media' as TabType, label: 'Media' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'bg-slate-800/80 text-emerald-400 border-emerald-400'
                : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/30'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Form */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Tab 1: Basic Info */}
        {activeTab === 'basic' && (
          <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 animate-in fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!isEditing) {
                      setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
                    }
                  }}
                  placeholder="e.g. EKS CI/CD Pipeline"
                  className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Slug (URL identifier)
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="eks-cicd-pipeline"
                  className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm font-mono text-emerald-400 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Publishing Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Published">Published (Publicly Visible)</option>
                  <option value="Draft">Draft (Hidden)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Short Description *
              </label>
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="e.g. Automated CI/CD pipeline for a containerized application on Amazon EKS."
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Project Image Section */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Project Image / Architecture Diagram
              </label>
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 p-4 rounded-xl bg-[#090e17] border border-slate-800">
                {/* Thumbnail Preview */}
                <div className="w-32 h-24 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center overflow-hidden shrink-0 relative group">
                  {architectureImage ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-950/60 to-slate-900 text-blue-400">
                      <Box size={36} className="text-cyan-400" />
                    </div>
                  ) : (
                    <ImageIcon size={24} className="text-slate-600" />
                  )}
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <p className="text-xs text-slate-400 font-mono">
                    {architectureImage || 'No image selected'}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors flex items-center space-x-1.5">
                      <Upload size={13} />
                      <span>Change Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>

                    {architectureImage && (
                      <button
                        type="button"
                        onClick={() => setArchitectureImage('')}
                        className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Details */}
        {activeTab === 'details' && (
          <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Overview Narrative
              </label>
              <textarea
                rows={4}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                placeholder="Comprehensive description of the architecture and goals..."
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Architecture Highlights Bullets */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Architecture Highlights (1 per line)
              </label>
              <textarea
                rows={4}
                value={highlights.join('\n')}
                onChange={(e) =>
                  setHighlights(
                    e.target.value.split('\n').filter((l) => l.trim().length > 0)
                  )
                }
                placeholder="Multi-AZ VPC with public and private subnets\nLeast-privilege security groups"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Key Metrics */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-slate-300">
                  Key Metrics / Proof Points
                </label>
                <button
                  type="button"
                  onClick={() => setMetrics([...metrics, { label: '', value: '' }])}
                  className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
                >
                  <Plus size={13} />
                  <span>Add Metric</span>
                </button>
              </div>

              <div className="space-y-2">
                {metrics.map((m, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Label (e.g. Provision time)"
                      value={m.label}
                      onChange={(e) => {
                        const updated = [...metrics];
                        updated[idx].label = e.target.value;
                        setMetrics(updated);
                      }}
                      className="flex-1 px-3 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. < 8 min)"
                      value={m.value}
                      onChange={(e) => {
                        const updated = [...metrics];
                        updated[idx].value = e.target.value;
                        setMetrics(updated);
                      }}
                      className="flex-1 px-3 py-2 bg-[#090e17] border border-slate-800 rounded-xl text-xs text-emerald-400 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setMetrics(metrics.filter((_, i) => i !== idx))}
                      className="p-2 text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Tech Stack */}
        {activeTab === 'tech' && (
          <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Tools & Technologies (Comma-separated)
              </label>
              <input
                type="text"
                value={toolsInput}
                onChange={(e) => setToolsInput(e.target.value)}
                placeholder="Terraform, AWS, Kubernetes, Docker, Helm, Argo CD"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
              <div className="flex flex-wrap gap-1.5 mt-3">
                {toolsInput
                  .split(',')
                  .map((t) => t.trim())
                  .filter((t) => t.length > 0)
                  .map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-semibold"
                    >
                      {tool}
                    </span>
                  ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Tags (Comma-separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="DevOps, CI/CD, Cloud, IaC, Security"
                className="w-full px-3.5 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        )}

        {/* Tab 4: Media & Links */}
        {activeTab === 'media' && (
          <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 animate-in fade-in">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                GitHub Repository URL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Github size={16} />
                </div>
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/project"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Live Demo / Documentation URL (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <ExternalLink size={16} />
                </div>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://demo.example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#090e17] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Form Actions */}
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
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
