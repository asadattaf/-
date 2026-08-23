import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Binary, 
  Layers, 
  Search, 
  Copy, 
  Check, 
  FileText, 
  Hash, 
  Cpu, 
  Terminal, 
  AlertCircle,
  ExternalLink,
  Code2,
  FolderTree,
  Filter
} from 'lucide-react';
import { AnalysisReport, ExtractedString } from '../types';
import { HexViewer } from './HexViewer';

interface DeepAnalyzerProps {
  report: AnalysisReport;
  strings: ExtractedString[];
  rawBytes: Uint8Array | null;
  lang: 'ar' | 'en';
  onNavigateToCode: (fileId: string) => void;
}

export const DeepAnalyzer: React.FC<DeepAnalyzerProps> = ({
  report,
  strings,
  rawBytes,
  lang,
  onNavigateToCode
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [stringsPage, setStringsPage] = useState(0);
  const stringsPerPage = 50;

  const isAr = lang === 'ar';

  const safeStrings = strings || [];
  const safeSections = report?.sections || [];
  const safeFeatures = report?.detectedFeatures || [];

  const filteredStrings = safeStrings.filter((item) => {
    const matchSearch = item.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.offset.toString(16).toLowerCase().includes(searchTerm.toLowerCase());
    const matchFilter = filterType === 'all' || item.type === filterType;
    return matchSearch && matchFilter;
  });

  const totalStringPages = Math.ceil(filteredStrings.length / stringsPerPage);
  const currentPagedStrings = filteredStrings.slice(
    stringsPage * stringsPerPage,
    (stringsPage + 1) * stringsPerPage
  );

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(key);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Cards: Summary Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Architecture Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">
                {isAr ? 'المعمارية والمترجم' : 'Target Architecture'}
              </p>
              <h3 className="text-sm font-semibold text-slate-100 mt-0.5">ARM Cortex-M4F</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">GNU GCC 9.3.1 (Thumb-2)</p>
            </div>
          </div>
        </div>

        {/* Binary Size */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Binary className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">
                {isAr ? 'حجم الملف & الأقسام' : 'Binary Dimensions'}
              </p>
              <h3 className="text-sm font-semibold text-slate-100 mt-0.5">
                {(report.fileSize / 1024).toFixed(1)} KB
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {report.sections.length} {isAr ? 'قطاعات ذاكرة' : 'memory sections'}
              </p>
            </div>
          </div>
        </div>

        {/* Extracted Strings */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">
                {isAr ? 'السلاسل والرموز' : 'Extracted Symbols'}
              </p>
              <h3 className="text-sm font-semibold text-slate-100 mt-0.5">
                {strings.length} {isAr ? 'عنصر نصي' : 'text tokens'}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {isAr ? 'مسارات ورموز C/C++' : 'Paths, strings, & symbols'}
              </p>
            </div>
          </div>
        </div>

        {/* Integrity Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">
                {isAr ? 'سلامة الشفرة' : 'Integrity & Security'}
              </p>
              <h3 className="text-sm font-semibold text-emerald-400 mt-0.5">
                {report.securityScore}% {isAr ? 'موثوق' : 'Verified'}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">CRC: {report.crc32}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hashes & File Details Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs space-y-3">
        <h3 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
          <Hash className="w-4 h-4 text-cyan-400" />
          {isAr ? 'البصمات الرقمية والتشفيرية (Cryptographic Hashes)' : 'Cryptographic Checksums'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="flex flex-col gap-0.5 truncate mr-2">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">SHA-256</span>
              <span className="font-mono text-slate-300 truncate">{report.sha256}</span>
            </div>
            <button
              onClick={() => handleCopy(report.sha256, 'sha256')}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
            >
              {copiedHash === 'sha256' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="flex flex-col gap-0.5 truncate mr-2">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">MD5 Signature</span>
              <span className="font-mono text-slate-300 truncate">{report.md5}</span>
            </div>
            <button
              onClick={() => handleCopy(report.md5, 'md5')}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
            >
              {copiedHash === 'md5' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Memory Map & Detected Features */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Memory Sections */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              {isAr ? 'خريطة قطاعات الذاكرة (Memory Sections)' : 'Memory Section Table'}
            </h3>
            <span className="text-xs text-slate-400">{safeSections.length} Sections</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 pb-2">
                  <th className="py-2">{isAr ? 'القسم' : 'Section'}</th>
                  <th className="py-2">{isAr ? 'العنوان' : 'Start Addr'}</th>
                  <th className="py-2">{isAr ? 'الحجم' : 'Size'}</th>
                  <th className="py-2">{isAr ? 'الصلاحيات' : 'Flags'}</th>
                  <th className="py-2">{isAr ? 'الإنتروبيا' : 'Entropy'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {safeSections.map((sec, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-2.5 font-semibold text-cyan-300">{sec.name}</td>
                    <td className="py-2.5 text-slate-300">{sec.startAddr}</td>
                    <td className="py-2.5 text-slate-400">{sec.size.toLocaleString()} B</td>
                    <td className="py-2.5 text-emerald-400">{sec.flags}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-blue-500 h-full rounded-full"
                            style={{ width: `${Math.min(100, (sec.entropy / 8) * 100)}%` }}
                          />
                        </div>
                        <span className="text-slate-400">{sec.entropy.toFixed(2)}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Discovered Features */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2 mb-3">
            <Code2 className="w-4 h-4 text-emerald-400" />
            {isAr ? 'الميزات والأنظمة المكتشفة' : 'Identified Subsystems'}
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            {isAr
              ? 'تم التعرف آلياً على وظائف وبرمجيات النظام المضمنة داخل الملف.'
              : 'Automated reverse engineering signature recognition.'}
          </p>

          <div className="space-y-2.5">
            {safeFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 text-slate-200"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extracted Strings Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-400" />
              {isAr ? 'سلاسل النصوص والرموز المستخرجة' : 'Extracted String Table & Symbols'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {isAr
                ? `تم استخراج وتوثيق ${filteredStrings.length} نص من أصل ${safeStrings.length} في كود الفيرموير`
                : `Indexed ${filteredStrings.length} of ${safeStrings.length} string literals and symbol names`}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder={isAr ? 'بحث في النصوص أو العناوين...' : 'Search strings or offset...'}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setStringsPage(0);
                }}
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Filter */}
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setStringsPage(0);
              }}
              className="bg-slate-950 border border-slate-700 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500"
            >
              <option value="all">{isAr ? 'الكل' : 'All Types'}</option>
              <option value="ascii">ASCII</option>
              <option value="symbol">{isAr ? 'رموز / دوال' : 'Symbols / Funcs'}</option>
              <option value="path">{isAr ? 'مسارات ملفات' : 'File Paths'}</option>
              <option value="hex">Hex / Keys</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="max-h-80 overflow-y-auto border border-slate-800 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 sticky top-0 border-b border-slate-800 text-slate-400">
              <tr>
                <th className="py-2.5 px-3">Offset</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Length</th>
                <th className="py-2.5 px-3">Extracted Content</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 font-mono">
              {currentPagedStrings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 font-sans">
                    {isAr ? 'لا توجد نتائج مطابقة' : 'No matching extracted strings'}
                  </td>
                </tr>
              ) : (
                currentPagedStrings.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-2 px-3 text-cyan-400">0x{item.offset.toString(16).toUpperCase()}</td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 text-[10px] rounded-full uppercase font-sans font-medium ${
                        item.type === 'path' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                        item.type === 'symbol' ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20' :
                        item.type === 'hex' ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20' :
                        'bg-slate-800 text-slate-300'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-slate-400">{item.length} B</td>
                    <td className="py-2 px-3 text-slate-200 max-w-md truncate font-sans">
                      {item.value}
                    </td>
                    <td className="py-2 px-3 text-right">
                      <button
                        onClick={() => handleCopy(item.value, `str-${idx}`)}
                        className="p-1 hover:bg-slate-700 text-slate-400 hover:text-white rounded"
                        title="Copy string"
                      >
                        {copiedHash === `str-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls for strings */}
        {totalStringPages > 1 && (
          <div className="flex items-center justify-between pt-3 border-t border-slate-800/60 text-xs text-slate-400">
            <span>
              {isAr
                ? `الصفحة ${stringsPage + 1} من ${totalStringPages} (${filteredStrings.length} نص)`
                : `Page ${stringsPage + 1} of ${totalStringPages} (${filteredStrings.length} strings)`}
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={stringsPage === 0}
                onClick={() => setStringsPage(p => Math.max(0, p - 1))}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded text-slate-200"
              >
                {isAr ? 'السابق' : 'Prev'}
              </button>
              <button
                disabled={stringsPage >= totalStringPages - 1}
                onClick={() => setStringsPage(p => Math.min(totalStringPages - 1, p + 1))}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded text-slate-200"
              >
                {isAr ? 'التالي' : 'Next'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Hex View */}
      <HexViewer data={rawBytes} lang={lang} />
    </div>
  );
};
