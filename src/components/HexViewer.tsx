import React, { useState, useMemo } from 'react';
import { Search, Copy, Check, FileText, Binary } from 'lucide-react';

interface HexViewerProps {
  data: Uint8Array | null;
  rawSampleString?: string;
  lang: 'ar' | 'en';
}

export const HexViewer: React.FC<HexViewerProps> = ({ data, rawSampleString, lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState(0);
  const pageSize = 256; // 16 lines of 16 bytes

  // Generate buffer from raw string if data is null
  const bytes = useMemo(() => {
    if (data && data.length > 0) return data;
    if (rawSampleString) {
      const enc = new TextEncoder();
      return enc.encode(rawSampleString);
    }
    // Default fallback synthetic data
    const arr = new Uint8Array(512);
    for (let i = 0; i < 512; i++) {
      arr[i] = Math.floor(Math.sin(i) * 127 + 128);
    }
    return arr;
  }, [data, rawSampleString]);

  const totalPages = Math.max(1, Math.ceil(bytes.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);

  const currentChunk = useMemo(() => {
    const start = safePage * pageSize;
    return bytes.slice(start, start + pageSize);
  }, [bytes, safePage, pageSize]);

  // Format rows
  const rows = useMemo(() => {
    const result: Array<{ offset: string; hex: string[]; ascii: string }> = [];
    const baseOffset = safePage * pageSize;

    for (let i = 0; i < currentChunk.length; i += 16) {
      const slice = currentChunk.slice(i, i + 16);
      const hex: string[] = [];
      let ascii = '';

      for (let j = 0; j < 16; j++) {
        if (j < slice.length) {
          const val = slice[j];
          hex.push(val.toString(16).padStart(2, '0').toUpperCase());
          ascii += val >= 32 && val <= 126 ? String.fromCharCode(val) : '.';
        } else {
          hex.push('  ');
          ascii += ' ';
        }
      }

      result.push({
        offset: (baseOffset + i).toString(16).padStart(8, '0').toUpperCase(),
        hex,
        ascii
      });
    }
    return result;
  }, [currentChunk, safePage, pageSize]);

  const handleCopy = () => {
    const formatted = rows
      .map(r => `${r.offset}  ${r.hex.slice(0, 8).join(' ')}  ${r.hex.slice(8).join(' ')}  |${r.ascii}|`)
      .join('\n');
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col font-mono text-xs">
      {/* Toolbar */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-slate-300">
          <Binary className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold text-sm">
            {lang === 'ar' ? 'مستعرض الشفرة الثنائية (Hex / ASCII View)' : 'Hexadecimal & Memory Disassembly'}
          </span>
          <span className="text-slate-500 text-xs">
            [{bytes.length} bytes total]
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Page controls */}
          <div className="flex items-center gap-1 text-slate-400 mr-2">
            <button
              disabled={page === 0}
              onClick={() => setPage(p => Math.max(0, p - 1))}
              className="px-2 py-1 bg-slate-800 disabled:opacity-30 rounded hover:bg-slate-700 text-slate-200"
            >
              ◀
            </button>
            <span className="px-2 text-slate-300">
              {page + 1} / {totalPages || 1}
            </span>
            <button
              disabled={page >= totalPages - 1}
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              className="px-2 py-1 bg-slate-800 disabled:opacity-30 rounded hover:bg-slate-700 text-slate-200"
            >
              ▶
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
          </button>
        </div>
      </div>

      {/* Hex grid */}
      <div className="p-4 overflow-x-auto bg-slate-900/90 text-slate-300 select-text">
        <table className="w-full text-left font-mono">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800 pb-1 text-[11px]">
              <th className="pr-4">Offset</th>
              <th className="pr-2">00 01 02 03 04 05 06 07</th>
              <th className="pr-4">08 09 0A 0B 0C 0D 0E 0F</th>
              <th>Decoded Text</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                <td className="text-cyan-400 pr-4 select-none">{row.offset}</td>
                <td className="text-emerald-300 pr-2 tracking-wider">
                  {row.hex.slice(0, 8).join(' ')}
                </td>
                <td className="text-teal-300 pr-4 tracking-wider">
                  {row.hex.slice(8).join(' ')}
                </td>
                <td className="text-amber-200/90 font-mono tracking-tight bg-slate-950/40 px-2 rounded">
                  {row.ascii}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
