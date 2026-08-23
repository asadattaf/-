import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DeepAnalyzer } from './components/DeepAnalyzer';
import { CodeStudio } from './components/CodeStudio';
import { ExecutionSandbox } from './components/ExecutionSandbox';
import { ExportModal } from './components/ExportModal';
import { FileUploader } from './components/FileUploader';
import { INITIAL_REPORT, INITIAL_FILES, EXTRACTED_STRINGS } from './utils/sampleData';
import { CodeExecutionEngine } from './utils/simulator';
import { CodeFile, AnalysisReport, ExtractedString, SimulationLog, SimulatorState } from './types';
import { 
  FileCode, 
  Terminal, 
  Download, 
  Play, 
  CheckCircle, 
  ShieldAlert, 
  RefreshCw,
  Search,
  BookOpen
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [currentTab, setCurrentTab] = useState<'analyzer' | 'code' | 'sandbox' | 'export'>('analyzer');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Data states
  const [report, setReport] = useState<AnalysisReport>(INITIAL_REPORT);
  const [files, setFiles] = useState<CodeFile[]>(INITIAL_FILES);
  const [strings, setStrings] = useState<ExtractedString[]>(EXTRACTED_STRINGS);
  const [rawBytes, setRawBytes] = useState<Uint8Array | null>(null);
  const [selectedFileId, setSelectedFileId] = useState<string>('f1');

  // Simulation Engine instance
  const engine = useMemo(() => new CodeExecutionEngine(), []);
  const [simulatorState, setSimulatorState] = useState<SimulatorState>(engine.getInitialState());
  const [logs, setLogs] = useState<SimulationLog[]>([
    {
      id: 'init-1',
      timestamp: new Date().toLocaleTimeString(),
      type: 'info',
      source: 'System',
      message: 'Firmware analysis engine initialized for AlgoForce AE1500 (v3.0.0).'
    },
    {
      id: 'init-2',
      timestamp: new Date().toLocaleTimeString(),
      type: 'success',
      source: 'Analyzer',
      message: 'Verified 6 functional source modules: ring_buffer.c, crypt.c, detector_core.c, Settings.cpp, etc.'
    }
  ]);

  const isAr = lang === 'ar';

  const handleResetToSample = () => {
    setReport(INITIAL_REPORT);
    setFiles(INITIAL_FILES);
    setStrings(EXTRACTED_STRINGS);
    setRawBytes(null);
    setSelectedFileId('f1');
    setLogs([
      {
        id: String(Date.now()),
        timestamp: new Date().toLocaleTimeString(),
        type: 'info',
        source: 'System',
        message: 'Loaded default AlgoForce E1500 firmware reference dataset.'
      }
    ]);
  };

  const handleFileProcessed = (
    newReport: AnalysisReport,
    newStrings: ExtractedString[],
    bytes: Uint8Array,
    newFiles: CodeFile[]
  ) => {
    try {
      setReport(newReport);
      setStrings(newStrings);
      setRawBytes(bytes);
      
      setFiles(prev => {
        const newIds = new Set(newFiles.map(f => f.id));
        const newPaths = new Set(newFiles.map(f => f.path));
        const filteredPrev = prev.filter(f => !newIds.has(f.id) && !newPaths.has(f.path));
        return [...newFiles, ...filteredPrev];
      });

      if (newFiles.length > 0) {
        setSelectedFileId(newFiles[0].id);
      }

      setLogs(prev => [
        {
          id: String(Date.now()),
          timestamp: new Date().toLocaleTimeString(),
          type: 'success',
          source: 'FileUploader',
          message: `Parsed file "${newReport.fileName}" successfully (${(newReport.fileSize / 1024).toFixed(1)} KB, ${newStrings.length} strings extracted).`
        },
        ...prev
      ]);
    } catch (err: any) {
      console.error('Error updating state after file upload:', err);
    }
  };

  const handleRunSimulation = (moduleName: string) => {
    setCurrentTab('sandbox');
    if (moduleName === 'ring_buffer') {
      const res = engine.pushToBuffer(0x5A);
      setLogs(prev => [res.log, ...prev]);
      setSimulatorState(prev => ({
        ...prev,
        bufferStats: res.bufferStats
      }));
    } else if (moduleName === 'crypto_auth') {
      const res = engine.runCryptoAuth(0x1F8402A1, 'AF-E1500-9842');
      setLogs(prev => [res.log, ...prev]);
      setSimulatorState(prev => ({
        ...prev,
        cryptoStatus: {
          ...prev.cryptoStatus,
          keyInitialized: res.success,
          authDigest: res.digest
        }
      }));
    } else if (moduleName === 'sensor_dsp') {
      const res = engine.sampleDspPulse();
      setLogs(prev => [res.log, ...prev]);
      setSimulatorState(prev => ({
        ...prev,
        detectorMetrics: {
          ...prev.detectorMetrics,
          signalStrength: res.magnitude,
          targetId: res.targetId
        }
      }));
    }
  };

  return (
    <div 
      className={`min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white ${isAr ? 'rtl' : 'ltr'}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Header component */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onUploadClick={() => {
          const el = document.getElementById('upload-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onQuickExport={() => setIsExportModalOpen(true)}
        onLoadSample={handleResetToSample}
        lang={lang}
        setLang={setLang}
        fileCount={files.length}
      />

      {/* Main Central Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Banner / Status Bar */}
        <div className="bg-gradient-to-r from-blue-900/30 via-slate-900 to-indigo-950/40 border border-blue-800/40 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center p-1.5 bg-blue-500/20 text-blue-400 rounded-lg">
                <FileCode className="w-5 h-5" />
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {isAr ? 'تحليل وفك شفرة الفيرموير وتثبيت الأكواد التنفيذية' : 'Firmware Disassembly & Code Execution Suite'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
              {isAr
                ? 'تم تحليل سلاسل الأكواد البرمجية المستخرجة وتثبيت هيكلية الملفات الأصلية (C / C++ / Headers) مع إتاحة المحاكاة الحية والتصدير الكامل للحزم.'
                : 'Decompiled firmware strings, structured C/C++ modules, live unit test sandbox, and full project package exporter.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-sm flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isAr ? 'تصدير المشروع' : 'Export Project'}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Deep Analyzer View */}
        {currentTab === 'analyzer' && (
          <div className="space-y-6 animate-fade-in">
            <div id="upload-section">
              <FileUploader onFileProcessed={handleFileProcessed} lang={lang} />
            </div>
            <DeepAnalyzer
              report={report}
              strings={strings}
              rawBytes={rawBytes}
              lang={lang}
              onNavigateToCode={(id) => {
                setSelectedFileId(id);
                setCurrentTab('code');
              }}
            />
          </div>
        )}

        {/* Tab 2: Code Studio View */}
        {currentTab === 'code' && (
          <div className="animate-fade-in">
            <CodeStudio
              files={files}
              selectedFileId={selectedFileId}
              onSelectFile={setSelectedFileId}
              onRunSimulation={handleRunSimulation}
              lang={lang}
            />
          </div>
        )}

        {/* Tab 3: Execution Sandbox View */}
        {currentTab === 'sandbox' && (
          <div className="animate-fade-in">
            <ExecutionSandbox
              engine={engine}
              state={simulatorState}
              setState={setSimulatorState}
              logs={logs}
              setLogs={setLogs}
              lang={lang}
            />
          </div>
        )}

        {/* Tab 4: Direct Export Hub View */}
        {currentTab === 'export' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 animate-fade-in">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Download className="w-5 h-5 text-purple-400" />
                {isAr ? 'مركز التصدير والحفظ' : 'Export & Distribution Center'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isAr ? 'حفظ وتصدير كافة مخرجات التحليل، الأكواد البرمجية، والمستندات الفنية.' : 'Download full bundle, individual source codes, or documentation.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">{isAr ? 'أرشيف المشروع البرمجي' : 'Source Code Bundle'}</h4>
                  <p className="text-xs text-slate-400 mt-1">{isAr ? 'ملف ZIP يحتوي على كافة ملفات C/C++ و Makefile ومجلدات المشروع.' : 'Full zip file with all source files, headers and build scripts.'}</p>
                </div>
                <button
                  onClick={() => setIsExportModalOpen(true)}
                  className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold"
                >
                  {isAr ? 'تصدير ZIP' : 'Export ZIP'}
                </button>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">{isAr ? 'تقرير التحليل الفني' : 'Technical Report'}</h4>
                  <p className="text-xs text-slate-400 mt-1">{isAr ? 'ملف Markdown منسق وجاهز مع كافة البصمات وجدول السلاسل النصية.' : 'Formatted Markdown document with full symbol and hash tables.'}</p>
                </div>
                <button
                  onClick={() => setIsExportModalOpen(true)}
                  className="mt-4 w-full py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold"
                >
                  {isAr ? 'عرض التقرير' : 'View Report'}
                </button>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">{isAr ? 'بيانات JSON للربط البرمجي' : 'Raw JSON Metadata'}</h4>
                  <p className="text-xs text-slate-400 mt-1">{isAr ? 'ملف JSON يحتوي على كل البيانات والرموز المفككة والمصفوفات.' : 'Structured JSON data for automated pipelines and tooling.'}</p>
                </div>
                <button
                  onClick={() => setIsExportModalOpen(true)}
                  className="mt-4 w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold"
                >
                  {isAr ? 'تصدير JSON' : 'Export JSON'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer component */}
      <Footer
        report={report}
        lang={lang}
        onQuickExport={() => setIsExportModalOpen(true)}
      />

      {/* Export Modal Dialog */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        files={files}
        report={report}
        lang={lang}
      />
    </div>
  );
}
