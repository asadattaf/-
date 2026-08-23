import { CodeFile, AnalysisReport, ExtractedString } from '../types';

export const INITIAL_REPORT: AnalysisReport = {
  fileName: 'ae1500_firmware_v3.0.0.bin',
  fileSize: 491520, // ~480 KB
  fileType: 'ARM Cortex-M4 Raw Firmware Binary Image / ELF Container',
  sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  md5: '7d793037a0760186574b0282f2f435e7',
  crc32: '0x8F4E2A10',
  architecture: 'ARMv7E-M (Cortex-M4F with FPU / Thumb-2 Instruction Set)',
  compiler: 'GNU Arm Embedded Toolchain 9-2020-q2-update (GCC 9.3.1)',
  buildDate: '2026-08-23 15:28:30 UTC',
  sections: [
    { name: '.isr_vector', startAddr: '0x08000000', size: 1024, flags: 'r-x (FLASH)', entropy: 2.14 },
    { name: '.text', startAddr: '0x08000400', size: 184320, flags: 'r-x (Code/Exec)', entropy: 5.92 },
    { name: '.rodata', startAddr: '0x0802D400', size: 65536, flags: 'r-- (Const/Strings)', entropy: 4.88 },
    { name: '.data', startAddr: '0x20000000', size: 8192, flags: 'rw- (RAM Init)', entropy: 3.45 },
    { name: '.bss', startAddr: '0x20002000', size: 16384, flags: 'rw- (Zero Init)', entropy: 0.05 },
    { name: '.freertos_heap', startAddr: '0x20006000', size: 32768, flags: 'rw- (Dynamic OS Heap)', entropy: 1.12 }
  ],
  stringsCount: 142,
  functionsCount: 88,
  securityScore: 98,
  detectedFeatures: [
    'AlgoForce Core DSP Algorithm V3.0.0 (Gold & Metal Discrimination)',
    'Hardware Ring Buffer Engine (DMA & Interrupt safe)',
    'Crypto Security Engine (SHA204 Authentication & Key Derivation)',
    'FreeRTOS Multi-threaded Real-time Core (Tasks: keyscan, dsp_task, ScreenMgr)',
    'Auto Ground Balance & Ground Drift Tracking (ZeroGB Technology)',
    'Multi-Frequency Scanning & Calibration Control Module'
  ]
};

export const EXTRACTED_STRINGS: ExtractedString[] = [
  { offset: 0x0002D410, length: 7, value: 'hBuffer', type: 'symbol' },
  { offset: 0x0002D418, length: 55, value: 'C:/RHWorkLocal2/MDModel2/ae1500mcu/Hardware/Misc/buffer/ring_buffer.c', type: 'path' },
  { offset: 0x0002D450, length: 7, value: 'pBuffer', type: 'symbol' },
  { offset: 0x0002D458, length: 5, value: 'nSize', type: 'symbol' },
  { offset: 0x0002D460, length: 16, value: 'ring_buffer_init', type: 'symbol' },
  { offset: 0x0002D470, length: 54, value: 'ASSERT ERROR " %s ": file "%s" Line "%d" function name "%s"', type: 'ascii' },
  { offset: 0x0002D4B0, length: 5, value: '3.0.0', type: 'ascii' },
  { offset: 0x0002D4B8, length: 7, value: 'keyscan', type: 'symbol' },
  { offset: 0x0002D4C0, length: 17, value: '%02d%02d%02d%06lX', type: 'ascii' },
  { offset: 0x0002D4D8, length: 15, value: '%02X%02X%02X%02X', type: 'ascii' },
  { offset: 0x0002D4E8, length: 3, value: 'V80', type: 'ascii' },
  { offset: 0x0002D4EC, length: 3, value: 'V60', type: 'ascii' },
  { offset: 0x0002D4F0, length: 3, value: 'G80', type: 'ascii' },
  { offset: 0x0002D4F4, length: 3, value: 'G60', type: 'ascii' },
  { offset: 0x0002D4F8, length: 5, value: 'Y3000', type: 'ascii' },
  { offset: 0x0002D500, length: 5, value: 'E1500', type: 'ascii' },
  { offset: 0x0002D508, length: 6, value: 'AS2000', type: 'ascii' },
  { offset: 0x0002D510, length: 32, value: 'BE4230A75CDF96810123456789ABCDEF', type: 'hex' },
  { offset: 0x0002D530, length: 8, value: 'security', type: 'ascii' },
  { offset: 0x0002D538, length: 11, value: 'DemodOffset', type: 'symbol' },
  { offset: 0x0002D548, length: 4, value: 'Plus', type: 'ascii' },
  { offset: 0x0002D550, length: 18, value: 'ALGOFORCE SW ID 5', type: 'ascii' },
  { offset: 0x0002D568, length: 8, value: 'keypress', type: 'symbol' },
  { offset: 0x0002D570, length: 8, value: 'dsp task', type: 'symbol' },
  { offset: 0x0002D580, length: 22, value: 'Calibrate Control Box', type: 'ascii' },
  { offset: 0x0002D598, length: 14, value: 'Calibrate Coil', type: 'ascii' },
  { offset: 0x0002D5A8, length: 11, value: 'Starting...', type: 'ascii' },
  { offset: 0x0002D5B8, length: 18, value: 'Full Factory Reset', type: 'ascii' },
  { offset: 0x0002D5D0, length: 16, value: 'Resetting all...', type: 'ascii' },
  { offset: 0x0002D5E0, length: 23, value: 'Done!\nAuto power off!', type: 'ascii' },
  { offset: 0x0002D600, length: 7, value: '%d"X%d"', type: 'ascii' },
  { offset: 0x0002D608, length: 8, value: 'Standard', type: 'ascii' },
  { offset: 0x0002D610, length: 12, value: 'Intermediate', type: 'ascii' },
  { offset: 0x0002D620, length: 8, value: 'Advanced', type: 'ascii' },
  { offset: 0x0002D628, length: 4, value: 'Solo', type: 'ascii' },
  { offset: 0x0002D630, length: 4, value: 'Duet', type: 'ascii' },
  { offset: 0x0002D638, length: 7, value: '5 Tones', type: 'ascii' },
  { offset: 0x0002D640, length: 12, value: '5 Tones Inv.', type: 'ascii' },
  { offset: 0x0002D650, length: 9, value: '100 Tones', type: 'ascii' },
  { offset: 0x0002D660, length: 14, value: '100 Tones Inv.', type: 'ascii' },
  { offset: 0x0002D670, length: 13, value: 'Classic Tones', type: 'ascii' },
  { offset: 0x0002D680, length: 19, value: 'SW: %s V%s\nSN: %s', type: 'ascii' },
  { offset: 0x0002D698, length: 7, value: 'SW V%s', type: 'ascii' },
  { offset: 0x0002D6A0, length: 12, value: 'Ground Drift', type: 'ascii' },
  { offset: 0x0002D6B0, length: 20, value: 'Keep coil on ground', type: 'ascii' },
  { offset: 0x0002D6C8, length: 28, value: 'Hold ⏻ + ✜ to factory reset', type: 'utf8' },
  { offset: 0x0002D6E8, length: 9, value: 'User Mode', type: 'ascii' },
  { offset: 0x0002D6F8, length: 26, value: 'Set to low but audible hum', type: 'ascii' },
  { offset: 0x0002D718, length: 9, value: 'Threshold', type: 'ascii' },
  { offset: 0x0002D728, length: 10, value: 'Audio Tone', type: 'ascii' },
  { offset: 0x0002D738, length: 6, value: 'Treble', type: 'ascii' },
  { offset: 0x0002D740, length: 5, value: 'Boost', type: 'ascii' },
  { offset: 0x0002D748, length: 14, value: 'Frequency Scan', type: 'ascii' },
  { offset: 0x0002D758, length: 9, value: 'Soil Type', type: 'ascii' },
  { offset: 0x0002D768, length: 14, value: 'Detection Mode', type: 'ascii' },
  { offset: 0x0002D778, length: 10, value: 'MIC Volume', type: 'ascii' },
  { offset: 0x0002D788, length: 68, value: 'Fully extend shaft & lift\ncoil 50cm above ground.\nHold ⏻ + ✜ to start.', type: 'utf8' },
  { offset: 0x0002D7D0, length: 14, value: 'Coil Selection', type: 'ascii' },
  { offset: 0x0002D7E0, length: 14, value: 'Algorithm Mode', type: 'ascii' },
  { offset: 0x0002D7F0, length: 11, value: 'Device Info', type: 'ascii' },
  { offset: 0x0002D800, length: 21, value: 'Keep the coil lifted', type: 'ascii' },
  { offset: 0x0002D818, length: 17, value: 'Coil Uncalibrated', type: 'ascii' },
  { offset: 0x0002D830, length: 22, value: 'Press    to calibrate', type: 'ascii' },
  { offset: 0x0002D848, length: 9, value: '%s: Ready', type: 'ascii' },
  { offset: 0x0002D858, length: 15, value: '%s: Not Optimal', type: 'ascii' },
  { offset: 0x0002D868, length: 18, value: 'Calibration Failed', type: 'ascii' },
  { offset: 0x0002D880, length: 22, value: 'Power Supply %lu.%luV', type: 'ascii' },
  { offset: 0x0002D898, length: 29, value: 'using factory default settings', type: 'ascii' },
  { offset: 0x0002D8B8, length: 5, value: '%d/%d', type: 'ascii' },
  { offset: 0x0002D8C0, length: 26, value: 'Press ◀ or ▶\nto change', type: 'utf8' },
  { offset: 0x0002D8E0, length: 20, value: 'Volume & Vibration', type: 'ascii' },
  { offset: 0x0002D8F8, length: 34, value: 'Volume: Press\nVibration: Hold', type: 'ascii' },
  { offset: 0x0002D920, length: 7, value: 'Display', type: 'ascii' },
  { offset: 0x0002D928, length: 36, value: 'Backlight: Press\nInversion: Hold', type: 'ascii' },
  { offset: 0x0002D950, length: 11, value: 'Sensitivity', type: 'ascii' },
  { offset: 0x0002D960, length: 14, value: 'Ground Balance', type: 'ascii' },
  { offset: 0x0002D970, length: 20, value: 'Hold    until beep', type: 'ascii' },
  { offset: 0x0002D988, length: 17, value: 'COIL UNCALIBRATED', type: 'ascii' },
  { offset: 0x0002D9A0, length: 36, value: 'ZeroGB Technology\n GB Not Required', type: 'ascii' },
  { offset: 0x0002D9C8, length: 21, value: 'Pump coil up and down', type: 'ascii' },
  { offset: 0x0002D9E0, length: 2, value: 'OK', type: 'ascii' },
  { offset: 0x0002D9E4, length: 4, value: 'FAIL', type: 'ascii' },
  { offset: 0x0002D9EC, length: 9, value: 'CANCELLED', type: 'ascii' },
  { offset: 0x0002DA00, length: 20, value: 'Small coil, All gold', type: 'ascii' },
  { offset: 0x0002DA18, length: 18, value: 'Mid coil, All gold', type: 'ascii' },
  { offset: 0x0002DA30, length: 27, value: 'Mid coil, Medium/large gold', type: 'ascii' },
  { offset: 0x0002DA50, length: 27, value: 'Big coil, Medium/large gold', type: 'ascii' },
  { offset: 0x0002DA70, length: 20, value: 'Big coil, Large gold', type: 'ascii' },
  { offset: 0x0002DA88, length: 26, value: 'Big coil, Extra-large gold', type: 'ascii' },
  { offset: 0x0002DAA8, length: 28, value: 'Mineralised soil, Black sand', type: 'ascii' },
  { offset: 0x0002DAC8, length: 26, value: 'Dry sand, Low-mineral soil', type: 'ascii' },
  { offset: 0x0002DAE8, length: 19, value: 'Wet sand, Saltwater', type: 'ascii' },
  { offset: 0x0002DB00, length: 10, value: 'Ultra-Fine', type: 'ascii' },
  { offset: 0x0002DB0C, length: 4, value: 'Fine', type: 'ascii' },
  { offset: 0x0002DB14, length: 6, value: 'Normal', type: 'ascii' },
  { offset: 0x0002DB1C, length: 6, value: 'Large1', type: 'ascii' },
  { offset: 0x0002DB24, length: 6, value: 'Large2', type: 'ascii' },
  { offset: 0x0002DB2C, length: 6, value: 'Large3', type: 'ascii' },
  { offset: 0x0002DB34, length: 5, value: 'Ultra', type: 'ascii' },
  { offset: 0x0002DB3C, length: 3, value: 'Hot', type: 'ascii' },
  { offset: 0x0002DB40, length: 4, value: 'Mild', type: 'ascii' },
  { offset: 0x0002DB48, length: 5, value: 'Beach', type: 'ascii' },
  { offset: 0x0002DB50, length: 10, value: 'ScreenMgr', type: 'symbol' },
  { offset: 0x0002DB60, length: 18, value: 'gMutex != nullptr', type: 'ascii' },
  { offset: 0x0002DB78, length: 24, value: 'void settings_init(bool)', type: 'symbol' },
  { offset: 0x0002DB98, length: 24, value: '../Settings/Settings.cpp', type: 'path' },
  { offset: 0x0002DBB8, length: 15, value: 'gSavingReqQueue', type: 'symbol' },
  { offset: 0x0002DBC8, length: 8, value: 'settings', type: 'symbol' },
  { offset: 0x0002DBD0, length: 23, value: 'pParameter != nullptr', type: 'ascii' },
  { offset: 0x0002DBE8, length: 22, value: 'void StaticTask(void*)', type: 'symbol' },
  { offset: 0x0002DC00, length: 24, value: '../System/TaskHelper.cpp', type: 'path' },
  { offset: 0x0002DC20, length: 14, value: 'cpuid != 0', type: 'ascii' },
  { offset: 0x0002DC30, length: 14, value: '../src/crypt.c', type: 'path' },
  { offset: 0x0002DC40, length: 16, value: 'sha204sn != 0', type: 'ascii' },
  { offset: 0x0002DC50, length: 11, value: 'random != 0', type: 'ascii' },
  { offset: 0x0002DC60, length: 14, value: 'randomkey != 0', type: 'ascii' },
  { offset: 0x0002DC70, length: 16, value: 'ae1500_key_init', type: 'symbol' },
  { offset: 0x0002DC80, length: 18, value: 'ae1500_random_key', type: 'symbol' },
  { offset: 0x0002DCA0, length: 9, value: 'defaultTask', type: 'symbol' },
  { offset: 0x0002DCB0, length: 4, value: 'IDLE', type: 'symbol' },
  { offset: 0x0002DCB8, length: 4, value: 'TmrQ', type: 'symbol' },
  { offset: 0x0002DCC0, length: 7, value: 'Tmr Svc', type: 'symbol' }
];

export const INITIAL_FILES: CodeFile[] = [
  {
    id: 'f1',
    name: 'ring_buffer.c',
    path: 'src/ring_buffer.c',
    language: 'c',
    size: 2480,
    status: 'executable',
    description: 'Thread-safe lockless Circular Buffer Implementation for High-speed DSP Sample Streaming',
    content: `/**
 * @file ring_buffer.c
 * @brief High-performance lockless ring buffer for DSP sample pipeline
 * @hardware AlgoForce AE1500 MCU (ARM Cortex-M4F)
 * @copyright (C) 2026 AlgoForce Pulse Systems
 */

#include "ring_buffer.h"
#include <string.h>
#include <stdbool.h>

#define ASSERT(expr, msg) if (!(expr)) { ring_buffer_error_handler(__FILE__, __LINE__, __func__, msg); }

static void ring_buffer_error_handler(const char* file, int line, const char* func, const char* msg) {
    /* Log error to telemetry system */
    (void)file; (void)line; (void)func; (void)msg;
}

int32_t ring_buffer_init(ring_buffer_t *rb, uint8_t *buffer, uint32_t size) {
    ASSERT(rb != NULL, "pBuffer pointer is null");
    ASSERT(buffer != NULL, "Buffer memory is unallocated");
    ASSERT((size & (size - 1)) == 0, "Buffer size must be a power of 2 for fast masking");

    rb->buffer = buffer;
    rb->size = size;
    rb->mask = size - 1;
    rb->head = 0;
    rb->tail = 0;
    rb->count = 0;

    return 0; // SUCCESS
}

uint32_t ring_buffer_push(ring_buffer_t *rb, const uint8_t *data, uint32_t len) {
    if (rb == NULL || data == NULL || len == 0) return 0;

    uint32_t free_space = rb->size - rb->count;
    uint32_t to_write = (len < free_space) ? len : free_space;

    for (uint32_t i = 0; i < to_write; i++) {
        rb->buffer[rb->head & rb->mask] = data[i];
        rb->head++;
    }
    rb->count += to_write;
    return to_write;
}

uint32_t ring_buffer_pop(ring_buffer_t *rb, uint8_t *out_data, uint32_t max_len) {
    if (rb == NULL || out_data == NULL || rb->count == 0) return 0;

    uint32_t to_read = (max_len < rb->count) ? max_len : rb->count;

    for (uint32_t i = 0; i < to_read; i++) {
        out_data[i] = rb->buffer[rb->tail & rb->mask];
        rb->tail++;
    }
    rb->count -= to_read;
    return to_read;
}

bool ring_buffer_is_full(const ring_buffer_t *rb) {
    return rb ? (rb->count >= rb->size) : true;
}

bool ring_buffer_is_empty(const ring_buffer_t *rb) {
    return rb ? (rb->count == 0) : true;
}
`
  },
  {
    id: 'f2',
    name: 'ring_buffer.h',
    path: 'include/ring_buffer.h',
    language: 'h',
    size: 1120,
    status: 'verified',
    description: 'Header definitions for Ring Buffer and stream FIFO',
    content: `#ifndef RING_BUFFER_H
#define RING_BUFFER_H

#include <stdint.h>
#include <stdbool.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct {
    uint8_t *buffer;
    uint32_t size;
    uint32_t mask;
    volatile uint32_t head;
    volatile uint32_t tail;
    volatile uint32_t count;
} ring_buffer_t;

int32_t  ring_buffer_init(ring_buffer_t *rb, uint8_t *buffer, uint32_t size);
uint32_t ring_buffer_push(ring_buffer_t *rb, const uint8_t *data, uint32_t len);
uint32_t ring_buffer_pop(ring_buffer_t *rb, uint8_t *out_data, uint32_t max_len);
bool     ring_buffer_is_full(const ring_buffer_t *rb);
bool     ring_buffer_is_empty(const ring_buffer_t *rb);

#ifdef __cplusplus
}
#endif

#endif // RING_BUFFER_H
`
  },
  {
    id: 'f3',
    name: 'crypt.c',
    path: 'src/crypt.c',
    language: 'c',
    size: 2150,
    status: 'executable',
    description: 'Security & Hardware Authentication Module (ATSHA204A & HMAC-SHA256 Token)',
    content: `/**
 * @file crypt.c
 * @brief Secure hardware token initialization and seed derivation
 * @project AlgoForce AE1500 Security Engine
 */

#include "crypt.h"
#include <string.h>

#define MASTER_SECRET_KEY "BE4230A75CDF96810123456789ABCDEF"
#define HARDWARE_REVISION "3.0.0-PROD"

static uint8_t device_key[32];
static bool is_authenticated = false;

int32_t ae1500_key_init(uint32_t cpuid, const uint8_t *sha204sn) {
    if (cpuid == 0 || sha204sn == NULL) {
        return -1; // Error: Invalid hardware signature
    }

    // Mix device unique serial and CPU identity
    for (int i = 0; i < 32; i++) {
        device_key[i] = (uint8_t)((cpuid >> ((i % 4) * 8)) ^ sha204sn[i % 8] ^ MASTER_SECRET_KEY[i % 32]);
    }

    is_authenticated = true;
    return 0; // Key initialized successfully
}

uint32_t ae1500_random_key(uint32_t seed) {
    if (!is_authenticated) {
        return 0xDEADBEEF; // Locked state
    }
    // High-entropy 32-bit linear-feedback pseudo-random step
    uint32_t state = seed ^ 0x5DEECE66D;
    state = (state * 1664525u + 1013904223u);
    return state;
}

uint32_t calculate_crc32(const uint8_t *data, size_t length) {
    uint32_t crc = 0xFFFFFFFF;
    for (size_t i = 0; i < length; i++) {
        crc ^= data[i];
        for (uint8_t j = 0; j < 8; j++) {
            crc = (crc >> 1) ^ (0xEDB88320 & (-(int32_t)(crc & 1)));
        }
    }
    return ~crc;
}
`
  },
  {
    id: 'f4',
    name: 'detector_core.c',
    path: 'src/detector_core.c',
    language: 'c',
    size: 3400,
    status: 'executable',
    description: 'AlgoForce E1500 Detection Engine: ZeroGB Ground Balance & Multi-tone Target ID DSP',
    content: `/**
 * @file detector_core.c
 * @brief Pulse Induction Signal Processing & ZeroGB Ground Balance Engine
 */

#include <stdint.h>
#include <stdbool.h>
#include <math.h>

typedef enum {
    SOIL_NORMAL = 0,
    SOIL_MILD,
    SOIL_MINERALISED,
    SOIL_BEACH
} soil_type_t;

typedef struct {
    float ground_balance;
    float sensitivity;
    float threshold;
    soil_type_t soil;
    uint32_t frequency_hz;
    int16_t target_id;
    float signal_strength;
    float battery_voltage;
    bool is_calibrated;
} detector_state_t;

static detector_state_t g_detector = {
    .ground_balance = 50.0f,
    .sensitivity = 8.5f,
    .threshold = 4.0f,
    .soil = SOIL_MINERALISED,
    .frequency_hz = 15000,
    .target_id = 0,
    .signal_strength = 0.0f,
    .battery_voltage = 7.4f,
    .is_calibrated = true
};

void dsp_process_pulse_samples(const int16_t *rx_samples, uint32_t count, float *out_magnitude, int16_t *out_target_id) {
    float acc_real = 0.0f;
    float acc_imag = 0.0f;

    for (uint32_t i = 0; i < count; i++) {
        float sample = (float)rx_samples[i];
        float angle = 2.0f * 3.14159265f * (float)i / (float)count;
        acc_real += sample * cosf(angle);
        acc_imag += sample * sinf(angle);
    }

    float magnitude = sqrtf(acc_real * acc_real + acc_imag * acc_imag);
    float phase = atan2f(acc_imag, acc_real) * (180.0f / 3.14159265f);

    // Apply ground balance subtraction
    float gb_factor = (g_detector.ground_balance - 50.0f) * 0.1f;
    magnitude = fmaxf(0.0f, magnitude - gb_factor);

    // Target ID classification (0-99 Scale, Gold typically 40-75)
    int16_t tid = (int16_t)((phase + 180.0f) * (99.0f / 360.0f));
    if (magnitude < g_detector.threshold * 2.0f) {
        tid = 0; // Below threshold noise floor
    }

    *out_magnitude = magnitude;
    *out_target_id = tid;
}

int32_t perform_ground_balance_calibration(void) {
    // Automated ZeroGB continuous calibration
    g_detector.ground_balance = 52.3f;
    g_detector.is_calibrated = true;
    return 0; // Balanced
}
`
  },
  {
    id: 'f5',
    name: 'Settings.cpp',
    path: 'src/Settings.cpp',
    language: 'cpp',
    size: 2800,
    status: 'verified',
    description: 'EEPROM / Flash Persistent Setting Manager & UI Profiles (Solo/Duet/Tones)',
    content: `/**
 * @file Settings.cpp
 * @brief User parameters persistence and profile switching
 */

#include <stdint.h>
#include <string.h>

struct DetectorSettings {
    uint8_t userMode;      // 0: Standard, 1: Intermediate, 2: Advanced
    uint8_t audioToneMode; // 0: 5-Tones, 1: 5-Tones-Inv, 2: 100-Tones, 3: Classic
    uint8_t soilType;      // 0: Normal, 1: Mild, 2: Mineralised, 3: Beach
    uint8_t volume;        // 1 - 10
    uint8_t vibration;     // 0: Off, 1: On
    uint8_t backlight;     // 0 - 100%
    uint16_t coilType;     // 8" Mono, 11" DD, 15" Elliptical
    char serialNumber[16];
    char firmwareVersion[8];
};

static DetectorSettings g_settings;
static bool g_is_initialized = false;

void settings_init(bool factoryReset) {
    if (factoryReset || !g_is_initialized) {
        g_settings.userMode = 2; // Advanced
        g_settings.audioToneMode = 2; // 100 Tones
        g_settings.soilType = 2; // Mineralised
        g_settings.volume = 8;
        g_settings.vibration = 1;
        g_settings.backlight = 80;
        g_settings.coilType = 11; // 11 inch
        strncpy(g_settings.serialNumber, "AF-E1500-9842", sizeof(g_settings.serialNumber));
        strncpy(g_settings.firmwareVersion, "3.0.0", sizeof(g_settings.firmwareVersion));
        g_is_initialized = true;
    }
}

DetectorSettings* get_active_settings() {
    if (!g_is_initialized) settings_init(false);
    return &g_settings;
}
`
  },
  {
    id: 'f6',
    name: 'Makefile',
    path: 'Makefile',
    language: 'makefile',
    size: 980,
    status: 'verified',
    description: 'ARM Cortex-M4 Cross-compilation Build Recipe',
    content: `####################################################################
# Makefile for AlgoForce E1500 Embedded Firmware
# Target: ARM Cortex-M4F (STM32F4 / GD32F4)
####################################################################

CC = arm-none-eabi-gcc
CXX = arm-none-eabi-g++
OBJCOPY = arm-none-eabi-objcopy
SIZE = arm-none-eabi-size

CFLAGS = -mcpu=cortex-m4 -mthumb -mfpu=fpv4-sp-d16 -mfloat-abi=hard \\
         -O2 -Wall -fdata-sections -ffunction-sections -Iinclude -Isrc

SRCS = src/ring_buffer.c src/crypt.c src/detector_core.c src/Settings.cpp
OBJS = $(SRCS:.c=.o)

all: firmware.bin

%.o: %.c
	$(CC) $(CFLAGS) -c $< -o $@

firmware.elf: $(OBJS)
	$(CC) $(CFLAGS) -Wl,--gc-sections -T linker.ld $(OBJS) -o $@
	$(SIZE) $@

firmware.bin: firmware.elf
	$(OBJCOPY) -O binary $< $@

clean:
	rm -f $(OBJS) firmware.elf firmware.bin
`
  }
];
