import React, { useState } from 'react';
import { 
  FileCode, 
  Copy, 
  Check, 
  Download, 
  Search, 
  FileCheck, 
  Cpu, 
  Layers, 
  Terminal,
  Play,
  FolderOpen,
  Sparkles
} from 'lucide-react';
import { CodeFile } from '../types';
import { downloadSingleFile } from '../utils/exporter';

interface CodeStudioProps {
  files: CodeFile[];
  selectedFileId: string;
  onSelectFile: (id: string) => void;
  onRunSimulation: (moduleName: string) => void;
  lang: 'ar' | 'en';
}

export const CodeStudio: React.FC<CodeStudioProps> = ({
  files,
  selectedFileId,
  onSelectFile,
  onRunSimulation,
  lang
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  const isAr = lang === 'ar';

  const activeFile = files.find((f) => f.id === selectedFileId) || files[0];

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = () => {
    if (!activeFile?.content) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!activeFile) return;
    downloadSingleFile(activeFile.name, activeFile.content || '');
  };

  if (!activeFile) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-400">
        <FileCode className="w-12 h-12 mx-auto mb-3 text-slate-600 animate-pulse" />
        <p className="text-sm font-semibold text-slate-300">
          {isAr ? 'لا توجد ملفات كود برمجية محملة حالياً' : 'No code files currently loaded'}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {isAr ? 'يرجى تحميل ملف أو استعادة العينة من الأعلى.' : 'Please upload a file or load sample data from the top bar.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* File Explorer Sidebar */}
      <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold text-sm text-slate-100">
              {isAr ? 'شجرة الملفات المستخرجة' : 'Extracted Source Tree'}
            </h3>
          </div>
          <span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-mono">
            {files.length} {isAr ? 'ملفات' : 'files'}
          </span>
        </div>

        {/* Filter search */}
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder={isAr ? 'تصفية الملفات...' : 'Filter files...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* List of files */}
        <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
          {filteredFiles.map((file) => {
            const isSelected = file.id === activeFile?.id;
            return (
              <button
                key={file.id}
                onClick={() => onSelectFile(file.id)}
                className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-start justify-between gap-2 ${
                  isSelected
                    ? 'bg-blue-600/15 border-blue-500/50 text-white'
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <div className="flex items-start gap-2.5 truncate">
                  <FileCode className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                  <div className="truncate">
                    <p className="font-mono text-xs font-semibold truncate text-slate-200">
                      {file.name}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5">
                      {file.path}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                    {file.language}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1">
                    {(file.size / 1024).toFixed(1)} KB
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Code Viewer and Actions */}
      <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col">
        {/* Editor Top Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-white">
                {activeFile.name}
              </span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded text-[11px] font-mono">
                {activeFile.status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            {activeFile.name === 'ring_buffer.c' && (
              <button
                onClick={() => onRunSimulation('ring_buffer')}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isAr ? 'تجربة وتشغيل' : 'Run Unit Tests'}</span>
              </button>
            )}

            {activeFile.name === 'crypt.c' && (
              <button
                onClick={() => onRunSimulation('crypto_auth')}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isAr ? 'اختبار المصادقة' : 'Test Crypto'}</span>
              </button>
            )}

            {activeFile.name === 'detector_core.c' && (
              <button
                onClick={() => onRunSimulation('sensor_dsp')}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isAr ? 'محاكاة DSP' : 'Simulate DSP'}</span>
              </button>
            )}

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ' : 'Copy')}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 bg-blue-600/90 hover:bg-blue-500 border border-blue-500 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isAr ? 'تنزيل الملف' : 'Export File'}</span>
            </button>
          </div>
        </div>

        {/* Code Description Notice */}
        <div className="bg-slate-800/40 px-4 py-2 border-b border-slate-800/60 text-xs text-slate-400 flex items-center justify-between">
          <span className="italic">{activeFile.description}</span>
          <span className="font-mono text-[11px] text-slate-500">
            {activeFile.content.split('\n').length} {isAr ? 'سطر' : 'lines'}
          </span>
        </div>

        {/* Code Body */}
        <div className="p-4 bg-slate-950 overflow-x-auto max-h-[550px] overflow-y-auto">
          <pre className="text-xs font-mono text-slate-200 leading-relaxed">
            <code>
              {activeFile.content.split('\n').map((line, idx) => (
                <div key={idx} className="flex hover:bg-slate-900/60 px-2 rounded">
                  <span className="text-slate-600 select-none w-10 text-right pr-4 inline-block">
                    {idx + 1}
                  </span>
                  <span className="flex-1 whitespace-pre">{line}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};
