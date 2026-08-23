import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Archive, 
  FileCode, 
  FileJson, 
  FileText, 
  Check, 
  Sparkles,
  Layers
} from 'lucide-react';
import { CodeFile, AnalysisReport } from '../types';
import { exportAllAsZip, downloadSingleFile, generateMarkdownReport } from '../utils/exporter';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  files: CodeFile[];
  report: AnalysisReport;
  lang: 'ar' | 'en';
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  files,
  report,
  lang
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!isOpen) return null;

  const isAr = lang === 'ar';

  const handleZipExport = async () => {
    try {
      setIsExporting(true);
      await exportAllAsZip(files, report);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJson = () => {
    const data = {
      report,
      files: files.map(f => ({
        name: f.name,
        path: f.path,
        language: f.language,
        size: f.size,
        content: f.content
      }))
    };
    downloadSingleFile(`${report.fileName}_full_export.json`, JSON.stringify(data, null, 2), 'application/json');
  };

  const handleExportMarkdown = () => {
    const md = generateMarkdownReport(report, files);
    downloadSingleFile('ANALYSIS_REPORT.md', md, 'text/markdown');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                {isAr ? 'تصدير الأكواد والملفات المستخرجة' : 'Export Extracted Code & Files'}
              </h3>
              <p className="text-xs text-slate-400">
                {isAr ? 'حزم برمجية متكاملة وقابلة للبناء والتشغيل المباشر' : 'Download fully packaged and compilable sources'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-300">
            {isAr
              ? 'اختر الصيغة المناسبة لتصدير الأكواد البرمجية المستخرجة من الفيرموير:'
              : 'Select your preferred export format for the decompiled codebase:'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* ZIP Full project */}
            <button
              onClick={handleZipExport}
              disabled={isExporting}
              className="flex flex-col items-start p-4 rounded-xl border border-blue-500/40 bg-blue-950/30 hover:bg-blue-900/40 text-left transition-all group"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <Archive className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-semibold bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">
                  {isAr ? 'موصى به' : 'Recommended'}
                </span>
              </div>
              <span className="font-bold text-sm text-slate-100 mb-1">
                {isAr ? 'حزمة المشروع الكاملة (.ZIP)' : 'Complete Project Archive (.ZIP)'}
              </span>
              <span className="text-xs text-slate-400">
                {isAr
                  ? 'يتضمن كل ملفات C/C++ و Makefile والتقرير وهيكلية المجلدات.'
                  : 'Includes all C/C++ sources, Makefile, include headers & report.'}
              </span>
            </button>

            {/* Markdown Report */}
            <button
              onClick={handleExportMarkdown}
              className="flex flex-col items-start p-4 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800/60 text-left transition-all group"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <FileText className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-semibold bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded-full">
                  DOCS
                </span>
              </div>
              <span className="font-bold text-sm text-slate-100 mb-1">
                {isAr ? 'تقرير تحليلي مفصل (Markdown)' : 'Markdown Analysis Report'}
              </span>
              <span className="text-xs text-slate-400">
                {isAr
                  ? 'ملف توثيقي باللغتين يحتوي على جدول الرموز والبصمات والقطاعات.'
                  : 'Technical documentation with symbols, hashes and offsets.'}
              </span>
            </button>

            {/* JSON Data */}
            <button
              onClick={handleExportJson}
              className="flex flex-col items-start p-4 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800/60 text-left transition-all group"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <FileJson className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded-full">
                  JSON
                </span>
              </div>
              <span className="font-bold text-sm text-slate-100 mb-1">
                {isAr ? 'بيانات مهيكلة (Raw JSON)' : 'Full Structured Manifest'}
              </span>
              <span className="text-xs text-slate-400">
                {isAr ? 'بيانات التحليل ومحتويات الملفات بصيغة JSON قابلة للبرمجة.' : 'Machine-readable JSON schema with metadata & sources.'}
              </span>
            </button>

            {/* Individual Files list info */}
            <div className="flex flex-col items-start p-4 rounded-xl border border-slate-800 bg-slate-950/30 text-left">
              <div className="flex items-center justify-between w-full mb-2">
                <FileCode className="w-6 h-6 text-purple-400" />
                <span className="text-[11px] font-semibold text-slate-400">
                  {files.length} {isAr ? 'ملف' : 'files'}
                </span>
              </div>
              <span className="font-bold text-sm text-slate-100 mb-1">
                {isAr ? 'تنزيل ملفات فردية' : 'Single File Downloads'}
              </span>
              <span className="text-xs text-slate-400">
                {isAr
                  ? 'يمكنك أيضًا تنزيل كل ملف على حدة مباشرة من تبويب "الأكواد المثبتة".'
                  : 'You can also download single files individually from the Code tab.'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-3.5 border-t border-slate-800 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition-colors"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
