import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink 
} from 'lucide-react';
import { uploadFile } from '../services/api';

interface ResumeManagerProps {
  resumePath: string;
  onUploadSuccess: (url: string) => void;
}

export const ResumeManager: React.FC<ResumeManagerProps> = ({
  resumePath,
  onUploadSuccess,
}) => {
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setUploadError(true);
      setStatusMessage('Please select a valid PDF file.');
      return;
    }

    setUploading(true);
    setStatusMessage(null);
    setUploadError(false);

    try {
      const data = await uploadFile(file, 'resume');
      setStatusMessage('Resume uploaded and synchronized successfully!');
      onUploadSuccess(data.url || '/resume.pdf');
    } catch (err: any) {
      setUploadError(true);
      setStatusMessage(err?.message || 'Upload error. Please check backend connection.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="pb-4 border-b border-slate-800">
        <h2 className="text-lg font-bold text-white">Resume Management</h2>
        <p className="text-xs text-slate-400">
          Upload and replace the primary downloadable resume PDF on your portfolio.
        </p>
      </div>

      {/* Main Upload Card */}
      <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        
        {/* Current Resume Info */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#090e17] border border-slate-800">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <FileText size={22} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Primary Resume Document</h3>
              <p className="text-xs text-slate-400 font-mono">
                {resumePath || '/resume.pdf'}
              </p>
            </div>
          </div>

          <a
            href={resumePath || '/resume.pdf'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Upload Dropzone */}
        <div className="border-2 border-dashed border-slate-800 hover:border-emerald-500/50 rounded-2xl p-10 text-center transition-colors">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <Upload size={28} />
          </div>
          <h4 className="text-base font-bold text-white mb-1">
            Upload new resume (PDF)
          </h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
            Selecting a new PDF will overwrite <span className="font-mono text-emerald-400">portfolio/public/resume.pdf</span> and immediately update all download links on your site.
          </p>

          <label className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 cursor-pointer transition-all">
            <Upload size={16} />
            <span>{uploading ? 'Uploading...' : 'Select PDF File'}</span>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div className={`p-4 rounded-xl border flex items-center space-x-3 text-xs text-white ${
            uploadError ? 'bg-red-950/60 border-red-500/40' : 'bg-slate-800/80 border-slate-700'
          }`}>
            {uploadError ? (
              <AlertCircle size={16} className="text-red-400 shrink-0" />
            ) : (
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}

      </div>

    </div>
  );
};
