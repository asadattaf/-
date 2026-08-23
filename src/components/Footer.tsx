import React from 'react';
import { ShieldCheck, Activity, HardDrive, TerminalSquare, Github, Download } from 'lucide-react';
import { AnalysisReport } from '../types';

interface FooterProps {
  report: AnalysisReport;
  lang: 'ar' | 'en';
  onQuickExport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ report, lang, onQuickExport }) => {
  const isAr = lang === 'ar';

  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 text-slate-400 text-xs py-4 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Status indicators */}
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-emerald-400 text-xs">
              {isAr ? 'النظام متصل وجاهز' : 'Engine Ready'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <HardDrive className="w-3.5 h-3.5 text-blue-400" />
            <span>{report.fileName}</span>
            <span className="text-slate-500">({(report.fileSize / 1024).toFixed(1)} KB)</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
            <span>CRC: <code className="text-teal-300 font-mono">{report.crc32}</code></span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
            <TerminalSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Target: <span className="text-slate-300">ARM Cortex-M4F</span></span>
          </div>
        </div>

        {/* Action & Copyright */}
        <div className="flex items-center gap-4">
          <button
            onClick={onQuickExport}
            className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-medium text-slate-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isAr ? 'تنزيل المشروع كاملاً' : 'Download Complete Package'}</span>
          </button>

          <span className="text-slate-600 hidden sm:inline">|</span>

          <span>
            {isAr ? '© 2026 هندسة برمجيات الفيرموير المتقدمة' : '© 2026 Embedded Firmware Studio'}
          </span>
        </div>
      </div>
    </footer>
  );
};
