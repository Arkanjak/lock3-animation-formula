import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "LOCK-3 ANIMATION FORMULA",
  "TOOLS: ChatGPT>Midjourney>Runway>ElevenLabs>Suno>CapCut. FIXED: 9:16 1080x1920, 24fps, 5s/scene, motion 4/10.",
  "PROMPT: '[CHAR], [ACTION], [PLACE], Pixar-style 3D, soft warm light --seed 4217'; negative: 'new face, morphing, text'.",
  "STEPS: 1 beats 2 sheet 3 still/scene 4 animate 5 voice+music 6 upscale, check vs sheet.",
  "CHARACTER LOCK: sheet (front/side/back) of Milo: small orange tabby, big green eyes, blue knitted scarf. Same CHAR text, seed 4217, sheet in every scene.",
  "SOUND LOCK: one voice/character (Milo: same warm meow); rain loop; one piano theme, same key, swells at light-up.",
  "QUALITY LOCK: one style phrase; upscale 1080x1920; low motion so fur/scarf never morph.",
  "EXAMPLE: S1 CHAR+'alone in gentle rain, unlit lantern' (sparse piano). S2 CHAR+'lantern glows gold, rain=sparkles' (swell+chime). S3 CHAR+'shares light under one big umbrella' (rain fades).",
  "CARRY-OVER: scene N last frame = reference for N+1; seed, CHAR, voice, key fixed - only ACTION varies.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = lines.join("\n");
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
