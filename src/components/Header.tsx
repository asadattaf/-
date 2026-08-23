import React from 'react';
import { 
  FileCode2, 
  Download, 
  UploadCloud, 
  PlayCircle, 
  Cpu, 
  Sparkles, 
  Languages, 
  Terminal,
  Layers,
  FileCheck
} from 'lucide-react';

interface HeaderProps {
  currentTab: 'analyzer' | 'code' | 'sandbox' | 'export';
  setCurrentTab: (tab: 'analyzer' | 'code' | 'sandbox' | 'export') => void;
  onUploadClick: () => void;
  onQuickExport: () => void;
  onLoadSample: () => void;
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  fileCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  onUploadClick,
  onQuickExport,
  onLoadSample,
  lang,
  setLang,
  fileCount
}) => {
  const isAr = lang === 'ar';

  return (
    <header className="border-b border-slate-700/60 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 lg:px-8 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white font-bold">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white tracking-tight">
                  {isAr ? 'مختبر تحليل وبرمجة الفيرموير' : 'Firmware & Code Studio'}
                </h1>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-0.5 rounded-full border border-emerald-500/30 font-medium">
                  v3.0.0 Pro
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {isAr
                  ? 'تحليل الشفرات الثنائية • تثبيت الأكواد • المحاكاة والتنفيذ • تصدير الحزم'
                  : 'Binary Decompiler • Code Extraction • Sandbox Runner • Full Export'}
              </p>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs flex items-center gap-1"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/80 w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setCurrentTab('analyzer')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
              currentTab === 'analyzer'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{isAr ? 'التحليل المعمق' : 'Deep Analysis'}</span>
          </button>

          <button
            onClick={() => setCurrentTab('code')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
              currentTab === 'code'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            <span>{isAr ? 'الأكواد المثبتة' : 'Code Library'}</span>
            <span className="ml-1 text-[10px] bg-slate-900/60 px-1.5 py-0.5 rounded-full text-cyan-300">
              {fileCount}
            </span>
          </button>

          <button
            onClick={() => setCurrentTab('sandbox')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
              currentTab === 'sandbox'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <PlayCircle className="w-4 h-4" />
            <span>{isAr ? 'التشغيل والمحاكاة' : 'Run & Execute'}</span>
          </button>

          <button
            onClick={() => setCurrentTab('export')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
              currentTab === 'export'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'مركز التصدير' : 'Export Hub'}</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onLoadSample}
            title={isAr ? 'إعادة تحميل عينة الفيرموير الأصلية' : 'Reload Original Binary'}
            className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{isAr ? 'عينة الملف' : 'Sample Data'}</span>
          </button>

          <button
            onClick={onUploadClick}
            className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <UploadCloud className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isAr ? 'رفع ملف' : 'Upload File'}</span>
          </button>

          <button
            onClick={onQuickExport}
            className="px-3.5 py-1.5 text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isAr ? 'تصدير الكل (ZIP)' : 'Export All (ZIP)'}</span>
          </button>

          <button
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1 transition-colors"
          >
            <Languages className="w-3.5 h-3.5 text-slate-400" />
            <span>{isAr ? 'English' : 'عربي'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
