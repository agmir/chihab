let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export type SoundEffectType = 'check' | 'levelUp' | 'feed' | 'badge' | 'tap';

export function playGentleSound(type: SoundEffectType, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const playTone = (freq: number, startOffset: number, duration: number, gainPeak: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (type === 'tap') {
      playTone(440, 0, 0.07, 0.03);
    } else if (type === 'check') {
      playTone(523.25, 0, 0.12, 0.06);
      playTone(659.25, 0.06, 0.16, 0.06);
    } else if (type === 'feed') {
      playTone(493.88, 0, 0.11, 0.05);
      playTone(587.33, 0.07, 0.14, 0.05);
    } else if (type === 'badge') {
      playTone(523.25, 0, 0.14, 0.06);
      playTone(659.25, 0.08, 0.14, 0.06);
      playTone(783.99, 0.16, 0.22, 0.07);
    } else if (type === 'levelUp') {
      playTone(523.25, 0, 0.15, 0.06);
      playTone(659.25, 0.09, 0.15, 0.06);
      playTone(783.99, 0.18, 0.15, 0.06);
      playTone(1046.5, 0.27, 0.3, 0.07);
    }
  } catch {
    // Gracefully ignore audio errors on restricted devices
  }
}

export function triggerHaptic(enabled: boolean, pattern: number | number[] = 14): void {
  if (!enabled) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported platforms
  }
}
