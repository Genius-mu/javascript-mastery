type Sound = "press" | "right" | "wrong" | "win";

const NOTES: Record<Sound, { notes: number[]; gap: number; type: OscillatorType }> = {
  press: { notes: [220], gap: 0, type: "triangle" },
  right: { notes: [523, 784], gap: 0.09, type: "triangle" },
  wrong: { notes: [220, 175], gap: 0.12, type: "sine" },
  win: { notes: [523, 659, 784, 1047], gap: 0.1, type: "triangle" }
};

let context: AudioContext | undefined;

/** Short tones made in the browser, so there are no audio files to download. */
export function playSound(name: Sound, enabled: boolean): void {
  if (!enabled || typeof AudioContext === "undefined") return;
  try {
    context ??= new AudioContext();
    void context.resume();
    const { notes, gap, type } = NOTES[name];
    notes.forEach((frequency, index) => {
      const start = context!.currentTime + index * gap;
      const tone = context!.createOscillator();
      const volume = context!.createGain();
      tone.type = type;
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
      tone.connect(volume).connect(context!.destination);
      tone.start(start);
      tone.stop(start + 0.22);
    });
  } catch {
    // Sound is a bonus. Never let it break a lesson.
  }
}
