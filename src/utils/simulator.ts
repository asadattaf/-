import { SimulatorState, SimulationLog } from '../types';

export class CodeExecutionEngine {
  private buffer: number[] = new Array(16).fill(0);
  private head = 0;
  private tail = 0;
  private count = 0;
  private bufferSize = 16;
  private keyInitialized = false;
  private authKey = '';

  public getInitialState(): SimulatorState {
    return {
      isRunning: false,
      activeModule: 'ring_buffer',
      memoryUsage: 48,
      bufferStats: {
        capacity: this.bufferSize,
        head: this.head,
        tail: this.tail,
        count: this.count,
        data: [...this.buffer]
      },
      cryptoStatus: {
        keyInitialized: false,
        sha204Ready: true,
        authDigest: '0x0000000000000000',
        randomSeed: 1337
      },
      detectorMetrics: {
        groundBalance: 52.3,
        sensitivity: 8.5,
        targetId: 64,
        frequencyHz: 15000,
        batteryVoltage: 7.8,
        signalStrength: 72,
        soilType: 'Mineralised'
      }
    };
  }

  public pushToBuffer(value: number): { success: boolean; log: SimulationLog; bufferStats: any } {
    const timestamp = new Date().toLocaleTimeString();
    if (this.count >= this.bufferSize) {
      return {
        success: false,
        log: {
          id: String(Date.now()),
          timestamp,
          type: 'error',
          source: 'ring_buffer.c',
          message: `[Buffer Overflow Warning] Cannot push 0x${value.toString(16).toUpperCase().padStart(2, '0')} - Buffer is full (${this.count}/${this.bufferSize})`
        },
        bufferStats: this.getBufferStats()
      };
    }

    this.buffer[this.head % this.bufferSize] = value;
    this.head = (this.head + 1) % this.bufferSize;
    this.count++;

    return {
      success: true,
      log: {
        id: String(Date.now()),
        timestamp,
        type: 'success',
        source: 'ring_buffer.c:ring_buffer_push()',
        message: `Pushed [0x${value.toString(16).toUpperCase().padStart(2, '0')}] to index ${this.head - 1}. Current usage: ${this.count}/${this.bufferSize}`
      },
      bufferStats: this.getBufferStats()
    };
  }

  public popFromBuffer(): { success: boolean; value: number | null; log: SimulationLog; bufferStats: any } {
    const timestamp = new Date().toLocaleTimeString();
    if (this.count === 0) {
      return {
        success: false,
        value: null,
        log: {
          id: String(Date.now()),
          timestamp,
          type: 'warning',
          source: 'ring_buffer.c',
          message: '[Buffer Underflow] Cannot pop - Buffer is empty.'
        },
        bufferStats: this.getBufferStats()
      };
    }

    const value = this.buffer[this.tail % this.bufferSize];
    this.buffer[this.tail % this.bufferSize] = 0;
    this.tail = (this.tail + 1) % this.bufferSize;
    this.count--;

    return {
      success: true,
      value,
      log: {
        id: String(Date.now()),
        timestamp,
        type: 'info',
        source: 'ring_buffer.c:ring_buffer_pop()',
        message: `Popped [0x${value.toString(16).toUpperCase().padStart(2, '0')}] from buffer. Remaining: ${this.count}/${this.bufferSize}`
      },
      bufferStats: this.getBufferStats()
    };
  }

  public clearBuffer(): { log: SimulationLog; bufferStats: any } {
    this.buffer = new Array(16).fill(0);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
    return {
      log: {
        id: String(Date.now()),
        timestamp: new Date().toLocaleTimeString(),
        type: 'info',
        source: 'ring_buffer.c:ring_buffer_init()',
        message: 'Ring buffer flushed and re-initialized (16 bytes capacity).'
      },
      bufferStats: this.getBufferStats()
    };
  }

  public runCryptoAuth(cpuId: number, serialNumber: string): { success: boolean; log: SimulationLog; digest: string } {
    const timestamp = new Date().toLocaleTimeString();
    if (!cpuId || !serialNumber) {
      return {
        success: false,
        log: {
          id: String(Date.now()),
          timestamp,
          type: 'error',
          source: 'crypt.c:ae1500_key_init()',
          message: 'FAILED: Invalid CPU ID or Serial Number null pointer.'
        },
        digest: '0x0000000000000000'
      };
    }

    this.keyInitialized = true;
    const rawDigest = (cpuId ^ 0xBE4230A7 ^ (serialNumber.length * 0x5DEECE)).toString(16).toUpperCase();
    this.authKey = '0x' + rawDigest.padStart(16, '0').slice(-16);

    return {
      success: true,
      log: {
        id: String(Date.now()),
        timestamp,
        type: 'success',
        source: 'crypt.c:ae1500_key_init()',
        message: `Auth Success! Key generated with CPU ID 0x${cpuId.toString(16).toUpperCase()} and SN [${serialNumber}] -> Token: ${this.authKey}`
      },
      digest: this.authKey
    };
  }

  public sampleDspPulse(): { magnitude: number; targetId: number; log: SimulationLog } {
    const randomSignal = Math.floor(Math.random() * 85) + 15;
    const targetId = Math.floor(45 + Math.random() * 30); // Gold range in 15kHz PI
    const timestamp = new Date().toLocaleTimeString();

    return {
      magnitude: randomSignal,
      targetId: targetId,
      log: {
        id: String(Date.now()),
        timestamp,
        type: 'execution',
        source: 'detector_core.c:dsp_process_pulse_samples()',
        message: `DSP Pulse processed (128 samples). Signal: ${randomSignal} dB, Phase Analyzed, Target ID: ${targetId} (High conductive gold target detected).`
      }
    };
  }

  private getBufferStats() {
    return {
      capacity: this.bufferSize,
      head: this.head,
      tail: this.tail,
      count: this.count,
      data: [...this.buffer]
    };
  }
}
