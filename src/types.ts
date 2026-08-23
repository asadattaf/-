export interface ExtractedString {
  offset: number;
  length: number;
  value: string;
  type: 'ascii' | 'utf8' | 'hex' | 'symbol' | 'path';
}

export interface CodeFile {
  id: string;
  name: string;
  path: string;
  language: 'c' | 'cpp' | 'h' | 'assembly' | 'makefile' | 'json' | 'markdown';
  size: number;
  content: string;
  status: 'verified' | 'extracted' | 'executable' | 'decompiled';
  description: string;
}

export interface BinarySection {
  name: string;
  startAddr: string;
  size: number;
  flags: string;
  entropy: number;
}

export interface AnalysisReport {
  fileName: string;
  fileSize: number;
  fileType: string;
  sha256: string;
  md5: string;
  crc32: string;
  architecture: string;
  compiler: string;
  buildDate: string;
  sections: BinarySection[];
  stringsCount: number;
  functionsCount: number;
  securityScore: number;
  detectedFeatures: string[];
}

export interface SimulationLog {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'execution';
  source: string;
  message: string;
  data?: any;
}

export interface SimulatorState {
  isRunning: boolean;
  activeModule: 'ring_buffer' | 'crypto_auth' | 'sensor_dsp' | 'calibration';
  memoryUsage: number;
  bufferStats: {
    capacity: number;
    head: number;
    tail: number;
    count: number;
    data: number[];
  };
  cryptoStatus: {
    keyInitialized: boolean;
    sha204Ready: boolean;
    authDigest: string;
    randomSeed: number;
  };
  detectorMetrics: {
    groundBalance: number;
    sensitivity: number;
    targetId: number;
    frequencyHz: number;
    batteryVoltage: number;
    signalStrength: number;
    soilType: 'Normal' | 'Mild' | 'Mineralised' | 'Beach';
  };
}
