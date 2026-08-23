import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RotateCcw, 
  Terminal, 
  Cpu, 
  Radio, 
  ShieldCheck, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  Zap,
  Trash2
} from 'lucide-react';
import { CodeExecutionEngine } from '../utils/simulator';
import { SimulatorState, SimulationLog } from '../types';

interface ExecutionSandboxProps {
  engine: CodeExecutionEngine;
  state: SimulatorState;
  setState: React.Dispatch<React.SetStateAction<SimulatorState>>;
  logs: SimulationLog[];
  setLogs: React.Dispatch<React.SetStateAction<SimulationLog[]>>;
  lang: 'ar' | 'en';
}

export const ExecutionSandbox: React.FC<ExecutionSandboxProps> = ({
  engine,
  state,
  setState,
  logs,
  setLogs,
  lang
}) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<'ring_buffer' | 'crypto_auth' | 'sensor_dsp' | 'calibration'>('ring_buffer');
  const [pushByteHex, setPushByteHex] = useState('0x4A');
  const [cpuIdInput, setCpuIdInput] = useState('0x1F8402A1');
  const [serialInput, setSerialInput] = useState('AF-E1500-9842');
  const [autoSampling, setAutoSampling] = useState(false);

  // Auto sampling timer for DSP
  useEffect(() => {
    let interval: any;
    if (autoSampling) {
      interval = setInterval(() => {
        handleSampleDsp();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [autoSampling]);

  const addLog = (log: SimulationLog) => {
    setLogs(prev => [log, ...prev.slice(0, 49)]);
  };

  const handlePush = () => {
    const val = parseInt(pushByteHex.replace('0x', ''), 16) || Math.floor(Math.random() * 255);
    const res = engine.pushToBuffer(val);
    addLog(res.log);
    setState(prev => ({
      ...prev,
      bufferStats: res.bufferStats
    }));
  };

  const handlePop = () => {
    const res = engine.popFromBuffer();
    addLog(res.log);
    setState(prev => ({
      ...prev,
      bufferStats: res.bufferStats
    }));
  };

  const handleClearBuffer = () => {
    const res = engine.clearBuffer();
    addLog(res.log);
    setState(prev => ({
      ...prev,
      bufferStats: res.bufferStats
    }));
  };

  const handleCryptoAuth = () => {
    const cid = parseInt(cpuIdInput.replace('0x', ''), 16) || 0x1F8402A1;
    const res = engine.runCryptoAuth(cid, serialInput);
    addLog(res.log);
    setState(prev => ({
      ...prev,
      cryptoStatus: {
        ...prev.cryptoStatus,
        keyInitialized: res.success,
        authDigest: res.digest
      }
    }));
  };

  const handleSampleDsp = () => {
    const res = engine.sampleDspPulse();
    addLog(res.log);
    setState(prev => ({
      ...prev,
      detectorMetrics: {
        ...prev.detectorMetrics,
        signalStrength: res.magnitude,
        targetId: res.targetId
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Module Selector tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('ring_buffer')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${
            activeTab === 'ring_buffer'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>{isAr ? '١. وحدة الذاكرة الحلقية (Ring Buffer)' : '1. Ring Buffer Module'}</span>
        </button>

        <button
          onClick={() => setActiveTab('crypto_auth')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${
            activeTab === 'crypto_auth'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{isAr ? '٢. التشفير والمصادقة (Crypto Auth)' : '2. Crypto & Auth Engine'}</span>
        </button>

        <button
          onClick={() => setActiveTab('sensor_dsp')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${
            activeTab === 'sensor_dsp'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>{isAr ? '٣. معالجة الإشارات والترددات (DSP Core)' : '3. DSP Signal Processor'}</span>
        </button>
      </div>

      {/* Main Execution Viewports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Interactive Interactive Testing Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* TAB 1: RING BUFFER */}
          {activeTab === 'ring_buffer' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    {isAr ? 'محاكي الذاكرة الحلقية (Ring Buffer Execution)' : 'Ring Buffer Execution Engine'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isAr ? 'تنفيذ حقيقي لدوال ring_buffer_push و ring_buffer_pop بدون قفل (Lockless)' : 'Direct C-equivalent runtime simulation for FIFO queue'}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-cyan-400">
                    {state.bufferStats.count} / {state.bufferStats.capacity} {isAr ? 'مستغل' : 'slots'}
                  </span>
                </div>
              </div>

              {/* Visual Memory Grid */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 mb-2 flex justify-between font-mono">
                  <span>Head: <b className="text-emerald-400">{state.bufferStats.head}</b></span>
                  <span>Tail: <b className="text-amber-400">{state.bufferStats.tail}</b></span>
                  <span>Fill: <b className="text-cyan-400">{Math.round((state.bufferStats.count / state.bufferStats.capacity) * 100)}%</b></span>
                </div>

                <div className="grid grid-cols-8 sm:grid-cols-8 gap-2">
                  {state.bufferStats.data.map((byte: number, idx: number) => {
                    const isHead = idx === (state.bufferStats.head % state.bufferStats.capacity);
                    const isTail = idx === (state.bufferStats.tail % state.bufferStats.capacity) && state.bufferStats.count > 0;
                    const hasData = byte !== 0;

                    return (
                      <div
                        key={idx}
                        className={`flex flex-col items-center justify-center p-2 rounded-lg border font-mono text-center transition-all ${
                          hasData
                            ? 'bg-blue-950/60 border-blue-500/50 text-blue-300'
                            : 'bg-slate-900/40 border-slate-800/80 text-slate-600'
                        }`}
                      >
                        <span className="text-[10px] text-slate-500">[{idx}]</span>
                        <span className="text-xs font-bold my-1">
                          {hasData ? `0x${byte.toString(16).toUpperCase().padStart(2, '0')}` : '--'}
                        </span>
                        <div className="flex gap-1 text-[9px]">
                          {isHead && <span className="text-emerald-400 font-bold">H</span>}
                          {isTail && <span className="text-amber-400 font-bold">T</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={pushByteHex}
                    onChange={(e) => setPushByteHex(e.target.value)}
                    placeholder="0xAA"
                    className="w-24 bg-slate-950 border border-slate-700 text-slate-100 text-xs rounded-lg px-2.5 py-2 font-mono focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    onClick={handlePush}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isAr ? 'إدراج (Push Byte)' : 'Push Byte'}</span>
                  </button>
                </div>

                <button
                  onClick={handlePop}
                  disabled={state.bufferStats.count === 0}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'سحب (Pop Byte)' : 'Pop Byte'}</span>
                </button>

                <button
                  onClick={handleClearBuffer}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-rose-300 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors ml-auto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تفريغ الذاكرة' : 'Clear'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: CRYPTO AUTH */}
          {activeTab === 'crypto_auth' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div>
                <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  {isAr ? 'نظام المصادقة والتشفير الأمني (ATSHA204 / Crypt.c)' : 'Cryptographic Security Engine'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr ? 'اختبار توليد مفاتيح التشفير والمصادقة المعتمدة على معالج الجهاز' : 'Test hardware token derivation and HMAC challenge-response'}
                </p>
              </div>

              <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">
                    {isAr ? 'معرف المعالج (CPU Unique ID)' : 'CPU Unique ID (Hex)'}
                  </label>
                  <input
                    type="text"
                    value={cpuIdInput}
                    onChange={(e) => setCpuIdInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 p-2 rounded font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">
                    {isAr ? 'الرقم التسلسلي للجهاز (Device Serial Number)' : 'Device Serial Number'}
                  </label>
                  <input
                    type="text"
                    value={serialInput}
                    onChange={(e) => setSerialInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 p-2 rounded font-mono"
                  />
                </div>
                <div className="p-3 bg-slate-900/80 rounded border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block text-[11px]">
                      {isAr ? 'المفتاح الرقمي المشفر (Derived Security Token)' : 'Derived Security Token'}
                    </span>
                    <span className="font-mono text-emerald-400 text-sm font-bold">
                      {state.cryptoStatus.authDigest}
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    state.cryptoStatus.keyInitialized ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {state.cryptoStatus.keyInitialized ? (isAr ? 'مصادق عليه ✓' : 'AUTH OK') : (isAr ? 'غير مصادق' : 'UNVERIFIED')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCryptoAuth}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>{isAr ? 'تنفيذ خوارزمية المصادقة (ae1500_key_init)' : 'Execute Hardware Authentication'}</span>
              </button>
            </div>
          )}

          {/* TAB 3: SENSOR & DSP */}
          {activeTab === 'sensor_dsp' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-slate-100 flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400" />
                    {isAr ? 'محاكي معالجة الإشارات النبضية (Pulse Induction DSP)' : 'Pulse Induction DSP Core'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isAr ? 'خوارزميات التمييز والتحليل الطيفي للمعادن وتوازن الأرضية' : 'Real-time target ID & soil discrimination algorithms'}
                  </p>
                </div>
                <button
                  onClick={() => setAutoSampling(!autoSampling)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    autoSampling
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {autoSampling ? (isAr ? 'إيقاف التدفق' : 'Stop Stream') : (isAr ? 'تدفق مستمر' : 'Auto Stream')}
                </button>
              </div>

              {/* Gauges and Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'معرف الهدف (Target ID)' : 'Target ID'}</span>
                  <span className="text-2xl font-bold font-mono text-amber-400">{state.detectorMetrics.targetId}</span>
                  <span className="text-[10px] text-emerald-400 block mt-0.5">{isAr ? 'ذهب / معدن ثمين' : 'Gold / High Cond.'}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'قوة الإشارة' : 'Signal Level'}</span>
                  <span className="text-2xl font-bold font-mono text-cyan-400">{state.detectorMetrics.signalStrength} <span className="text-xs font-normal">dB</span></span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Peak Amplitude</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'توازن التربة' : 'Ground Balance'}</span>
                  <span className="text-2xl font-bold font-mono text-slate-200">{state.detectorMetrics.groundBalance}</span>
                  <span className="text-[10px] text-teal-400 block mt-0.5">ZeroGB Auto</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'جهد البطارية' : 'Battery'}</span>
                  <span className="text-2xl font-bold font-mono text-emerald-400">{state.detectorMetrics.batteryVoltage} <span className="text-xs font-normal">V</span></span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">2S Li-Ion OK</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSampleDsp}
                  className="flex-1 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isAr ? 'تحليل عينة نبضية جديدة (Process Pulse)' : 'Process Single Pulse Sample'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live Terminal / Execution Console Log */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col h-[420px]">
          <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-xs font-semibold text-slate-200">
                {isAr ? 'سجل التنفيذ والمخرجات (Live Output)' : 'Live Execution Terminal'}
              </span>
            </div>
            <button
              onClick={() => setLogs([])}
              className="text-[11px] text-slate-400 hover:text-rose-300 transition-colors"
            >
              {isAr ? 'مسح' : 'Clear'}
            </button>
          </div>

          <div className="flex-1 p-3 bg-black/70 overflow-y-auto font-mono text-[11px] space-y-2 select-text">
            {logs.length === 0 ? (
              <div className="text-slate-500 italic p-4 text-center">
                {isAr ? 'لا توجد عمليات مسجلة حتى الآن. انقر على أي زر للتشغيل والتنفيذ.' : 'No execution events yet. Trigger an action to inspect real-time outputs.'}
              </div>
            ) : (
              logs.map((l) => (
                <div key={l.id} className="border-b border-slate-800/40 pb-1.5">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px]">
                    <span>[{l.timestamp}]</span>
                    <span className="text-cyan-400 font-semibold">{l.source}</span>
                  </div>
                  <div className={`mt-0.5 leading-relaxed ${
                    l.type === 'error' ? 'text-rose-400' :
                    l.type === 'warning' ? 'text-amber-300' :
                    l.type === 'success' ? 'text-emerald-300' :
                    l.type === 'execution' ? 'text-teal-300' :
                    'text-slate-200'
                  }`}>
                    {l.message}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
