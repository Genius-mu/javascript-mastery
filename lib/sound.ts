type Sound = "press" | "right" | "wrong" | "win";

const NOTES: Record<Sound, { notes: number[]; gap: number; type: OscillatorType }> = {
  press: { notes: [220], gap: 0, type: "triangle" },
  right: { notes: [523, 784], gap: 0.09, type: "triangle" },
  wrong: { notes: [220, 175], gap: 0.12, type: "sine" },
  win: { notes: [523, 659, 784, 1047], gap: 0.1, type: "triangle" }
};

let context: AudioContext | undefined;

/** Short tones made in the browser, so there are no audio files to download. */
function playTone(frequency: number, type: OscillatorType, delay: number, length: number) {
  context ??= new AudioContext();
  void context.resume();
  const start = context.currentTime + delay;
  const tone = context.createOscillator();
  const volume = context.createGain();
  tone.type = type;
  tone.frequency.value = frequency;
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
  tone.connect(volume).connect(context.destination);
  tone.start(start);
  tone.stop(start + length + 0.02);
}

/** Sound is a bonus. Never let it break a lesson. */
function quietly(enabled: boolean, play: () => void) {
  if (!enabled || typeof AudioContext === "undefined") return;
  try {
    play();
  } catch {
    // The browser refused to play audio.
  }
}

export function playSound(name: Sound, enabled: boolean): void {
  const { notes, gap, type } = NOTES[name];
  quietly(enabled, () => notes.forEach((note, index) => playTone(note, type, index * gap, 0.2)));
}

/** One longer note, for keys that act like a piano. */
export function playNote(frequency: number, enabled: boolean): void {
  quietly(enabled, () => playTone(frequency, "triangle", 0, 0.7));
}
