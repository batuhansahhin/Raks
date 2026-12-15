import { Audio } from 'expo-av';
import { loadSoundMuted, saveSoundMuted } from './storage';

export type RetroSoundName =
  | 'click'
  | 'cardNext'
  | 'countdownTick'
  | 'countdownGo'
  | 'locked'
  | 'unlock';

interface ToneStep {
  freq: number;
  durationMs: number;
  volume?: number;
}

const SOUND_PATTERNS: Record<RetroSoundName, ToneStep[]> = {
  click: [{ freq: 660, durationMs: 45, volume: 0.25 }],
  cardNext: [
    { freq: 523, durationMs: 45, volume: 0.22 },
    { freq: 784, durationMs: 65, volume: 0.25 },
  ],
  countdownTick: [{ freq: 440, durationMs: 90, volume: 0.28 }],
  countdownGo: [
    { freq: 523, durationMs: 65, volume: 0.25 },
    { freq: 659, durationMs: 65, volume: 0.25 },
    { freq: 1046, durationMs: 130, volume: 0.3 },
  ],
  locked: [
    { freq: 220, durationMs: 70, volume: 0.28 },
    { freq: 165, durationMs: 110, volume: 0.28 },
  ],
  unlock: [
    { freq: 523, durationMs: 60, volume: 0.26 },
    { freq: 659, durationMs: 60, volume: 0.26 },
    { freq: 784, durationMs: 60, volume: 0.26 },
    { freq: 1046, durationMs: 140, volume: 0.3 },
  ],
};

const BASE64_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function bytesToBase64(bytes: Uint8Array): string {
  let output = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const c = i + 2 < bytes.length ? bytes[i + 2] : 0;

    const triplet = (a << 16) | (b << 8) | c;
    output += BASE64_CHARS[(triplet >> 18) & 0x3f];
    output += BASE64_CHARS[(triplet >> 12) & 0x3f];
    output += i + 1 < bytes.length ? BASE64_CHARS[(triplet >> 6) & 0x3f] : '=';
    output += i + 2 < bytes.length ? BASE64_CHARS[triplet & 0x3f] : '=';
  }
  return output;
}

/**
 * Generates an 8-bit square-wave chiptune WAV as a base64 data URI in memory.
 * Requires zero external audio asset files.
 */
function createChiptuneWavDataUri(steps: ToneStep[]): string {
  const sampleRate = 11025;
  const totalSamples = steps.reduce(
    (acc, step) => acc + Math.floor((sampleRate * step.durationMs) / 1000),
    0
  );

  const dataSize = totalSamples; // 8-bit unsigned mono PCM (1 byte/sample)
  const buffer = new Uint8Array(44 + dataSize);
  const view = new DataView(buffer.buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      buffer[offset + i] = str.charCodeAt(i);
    }
  };

  // RIFF header
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');

  // fmt chunk
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM
  view.setUint16(20, 1, true); // AudioFormat = 1
  view.setUint16(22, 1, true); // NumChannels = 1 (Mono)
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate, true); // ByteRate
  view.setUint16(32, 1, true); // BlockAlign
  view.setUint16(34, 8, true); // BitsPerSample = 8

  // data chunk
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let sampleOffset = 44;
  for (const step of steps) {
    const count = Math.floor((sampleRate * step.durationMs) / 1000);
    const amp = Math.round(127 * (step.volume ?? 0.25));
    for (let i = 0; i < count; i++) {
      // Gentle envelope fade-out at end of each note to avoid harsh clicks
      const env = i > count * 0.8 ? (count - i) / (count * 0.2) : 1;
      const phase = (i * step.freq) / sampleRate;
      const square = phase - Math.floor(phase) < 0.5 ? 1 : -1;
      const sample = 128 + Math.round(square * amp * env);
      buffer[sampleOffset++] = Math.max(0, Math.min(255, sample));
    }
  }

  return `data:audio/wav;base64,${bytesToBase64(buffer)}`;
}

class RetroSoundService {
  private muted = false;
  private initialized = false;
  private uriCache: Partial<Record<RetroSoundName, string>> = {};

  async init(): Promise<boolean> {
    if (this.initialized) return this.muted;
    this.muted = await loadSoundMuted();
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: false,
        allowsRecordingIOS: false,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
    } catch {
      // Non-fatal if audio mode cannot be configured
    }
    this.initialized = true;
    return this.muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  async setMuted(muted: boolean): Promise<void> {
    this.muted = muted;
    await saveSoundMuted(muted);
  }

  async toggleMute(): Promise<boolean> {
    const next = !this.muted;
    await this.setMuted(next);
    if (!next) {
      await this.play('click');
    }
    return next;
  }

  async play(name: RetroSoundName): Promise<void> {
    if (this.muted) return;

    try {
      if (!this.uriCache[name]) {
        this.uriCache[name] = createChiptuneWavDataUri(SOUND_PATTERNS[name]);
      }
      const uri = this.uriCache[name]!;
      const { sound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: true, volume: 0.7 }
      );
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync().catch(() => {});
        }
      });
    } catch {
      // Fail silently so sound issues never interrupt gameplay
    }
  }
}

export const soundService = new RetroSoundService();
