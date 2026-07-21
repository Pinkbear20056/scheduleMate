export const TONES = ["mint", "sky", "blue", "lavender", "pink", "yellow"];

export function randomTone() {
  return TONES[Math.floor(Math.random() * TONES.length)];
}

// blocks saved before the color field existed fall back to the old per-type tones
export function getTone(block, type) {
  return block.color || (type === "course" ? "sky" : "lavender");
}
