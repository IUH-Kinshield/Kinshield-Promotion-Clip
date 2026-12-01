# KinShield Promo Under-60-Second Cut Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a KinShield promotional composition that renders at approximately 55 seconds and remains strictly below 60 seconds.

**Architecture:** Keep the existing seven-scene Remotion composition and visual identity. Add one canonical Vietnamese narration source that drives both generated voice tracks and subtitle copy, regenerate the existing MP3 assets through KinShield-AI's `/ai/tts` endpoint, then synchronize scene animation timings and composition duration to the measured audio.

**Tech Stack:** Next.js 16, Remotion 4, TypeScript, Node.js built-in `fetch`, KinShield-AI FastAPI `/ai/tts` using Edge-TTS.

---

## File map

- Create `src/remotion/KinShieldPromo/narration.json` as the single source for the short Vietnamese voice tracks and subtitle lines.
- Create `scripts/generate-promo-voiceover.mjs` to request MP3s from the existing KinShield-AI TTS route and replace the composition's eight voice tracks.
- Replace `public/audio/scene1_hook.mp3`, `scene2_intro.mp3`, `scene3_layer1.mp3`, `scene4_layer2.mp3`, `scene4_alert.mp3`, `scene5_layer3.mp3`, `scene6_momo.mp3`, and `scene7_outro.mp3`; update their measured values in `public/audio/durations.json`.
- Modify `src/remotion/KinShieldPromo/theme.ts` for scene lengths and the `<60s` guard.
- Modify `src/remotion/KinShieldPromo/scenes/Scene1Hook.tsx` through `Scene7Outro.tsx` to use the canonical subtitle copy and fit animations/audio cues to the shorter scenes.
- Modify `src/app/page.tsx` to display the duration derived from the composition instead of the current hard-coded “~94 giây”.

## Task 1: Add a canonical short script and voiceover generator

**Files:**
- Create: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\narration.json`
- Create: `Kinshield-Promotion-Clip\scripts\generate-promo-voiceover.mjs`

- [ ] **Step 1: Add the approved message sequence**

Create `src/remotion/KinShieldPromo/narration.json` with the following content:

```json
{
  "voice": "vi-VN-HoaiMyNeural",
  "tracks": {
    "scene1_hook": {
      "file": "scene1_hook.mp3",
      "lines": [
        "Chỉ một cuộc gọi hay tin nhắn giả mạo cũng có thể khiến gia đình mất tiền trong vài phút."
      ]
    },
    "scene2_intro": {
      "file": "scene2_intro.mp3",
      "lines": [
        "KinShield là tấm khiên gia đình, bảo vệ từ tin nhắn đến giao dịch."
      ]
    },
    "scene3_layer1": {
      "file": "scene3_layer1.mp3",
      "lines": [
        "Lớp một: X-Ray và ChatGuard kiểm tra tin nhắn, đường link, hóa đơn và mã VietQR ngay trên điện thoại.",
        "Nội dung riêng tư được giữ tại máy."
      ]
    },
    "scene4_layer2": {
      "file": "scene4_layer2.mp3",
      "lines": [
        "Lớp hai: Voice AI nhận diện lời đe dọa, nhắc cha mẹ dừng lại và báo người thân."
      ]
    },
    "scene4_alert": {
      "file": "scene4_alert.mp3",
      "lines": [
        "Cô chú dừng lại! Đừng chuyển tiền; hãy gọi người thân."
      ]
    },
    "scene5_layer3": {
      "file": "scene5_layer3.mp3",
      "lines": [
        "Lớp ba giữ lệnh chuyển tiền 180 giây để gia đình xác minh.",
        "Người thân có thể chặn; nếu hết giờ, lệnh tự hủy an toàn."
      ]
    },
    "scene6_momo": {
      "file": "scene6_momo.mp3",
      "lines": [
        "KinShield chạy trên Android và Web, sẵn sàng tích hợp vào MoMo."
      ]
    },
    "scene7_outro": {
      "file": "scene7_outro.mp3",
      "lines": [
        "KinShield — giữ bình tĩnh cho cha mẹ, an tâm cho con.",
        "Tìm hiểu tại kinshield.click."
      ]
    }
  }
}
```

- [ ] **Step 2: Add a generator that fails explicitly when TTS is unavailable**

Create `scripts/generate-promo-voiceover.mjs`:

```js
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const narrationPath = path.join(
  root,
  "src",
  "remotion",
  "KinShieldPromo",
  "narration.json",
);
const audioDirectory = path.join(root, "public", "audio");
const ttsUrl =
  process.env.KINSHIELD_TTS_URL ?? "http://localhost:8000/ai/tts";
const narration = JSON.parse(await readFile(narrationPath, "utf8"));

if (!narration.voice || !narration.tracks) {
  throw new Error("Narration must define a voice and tracks.");
}

await mkdir(audioDirectory, { recursive: true });
const generatedTracks = [];

for (const [trackName, track] of Object.entries(narration.tracks)) {
  if (!track.file || !Array.isArray(track.lines) || track.lines.length === 0) {
    throw new Error(`Narration track "${trackName}" is incomplete.`);
  }

  const text = track.lines.join(" ").trim();
  const response = await fetch(ttsUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text, voice: narration.voice }),
  });

  if (!response.ok) {
    throw new Error(
      `TTS failed for "${trackName}" with HTTP ${response.status}: ${await response.text()}`,
    );
  }

  const audio = Buffer.from(await response.arrayBuffer());
  if (audio.length === 0) {
    throw new Error(`TTS returned empty audio for "${trackName}".`);
  }

  generatedTracks.push({ file: track.file, audio });
}

for (const { file, audio } of generatedTracks) {
  await writeFile(path.join(audioDirectory, file), audio);
  console.log(`Generated ${file} (${audio.length} bytes).`);
}
```

- [ ] **Step 3: Check the generator syntax**

Run from `Kinshield-Promotion-Clip`:

```powershell
node --check .\scripts\generate-promo-voiceover.mjs
```

Expected: exit code `0`.

- [ ] **Step 4: Generate the eight tracks**

Ensure KinShield-AI is configured and serving `POST /ai/tts`, then run from `Kinshield-Promotion-Clip`:

```powershell
$env:KINSHIELD_TTS_URL = 'http://localhost:8000/ai/tts'
node .\scripts\generate-promo-voiceover.mjs
```

Expected: eight `Generated ...` lines and updated MP3 files in `public/audio`. The script must stop with an error on a failed or empty response; do not keep the old long MP3 as a success-shaped fallback.

## Task 2: Measure voice tracks and fit each scene

**Files:**
- Modify: `Kinshield-Promotion-Clip\public\audio\durations.json`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\theme.ts`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene1Hook.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene2Intro.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene3Layer1.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene4Layer2.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene5Layer3.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene6MoMo.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene7Outro.tsx`

- [ ] **Step 1: Measure the generated MP3s**

From `Kinshield-Promotion-Clip`, run the bundled Windows `ffprobe` for each track:

```powershell
$probe = '.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe'
Get-ChildItem .\public\audio\scene*.mp3 | ForEach-Object {
    $seconds = & $probe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $_.FullName
    '{0}: {1}s ({2} frames at 30 fps)' -f $_.Name, $seconds, [Math]::Ceiling([double]$seconds * 30)
}
```

Expected: one positive duration for each of the eight generated MP3s.

- [ ] **Step 2: Update `durations.json` from measured output**

Replace the old durations with each generated file's measured `seconds` and `frames_30fps` values. Keep the existing JSON keys and do not estimate timings from character count.

- [ ] **Step 3: Set the initial scene frame budget**

In `theme.ts`, use 30 fps and these initial raw scene budgets:

```ts
export const SCENE_DURATIONS = {
  scene1Hook: 150,
  scene2Intro: 150,
  scene3Layer1: 270,
  scene4Layer2: 300,
  scene5Layer3: 390,
  scene6MoMo: 180,
  scene7Outro: 300,
} as const;
```

The raw durations total 1,740 frames. Preserve six 15-frame transitions, so
`PROMO_TOTAL_FRAMES` must calculate to `1,650` frames, exactly 55 seconds. Use
the measured audio durations to ensure every voice track ends before its scene;
if a track exceeds its scene budget, tighten that narration and regenerate the
track rather than speeding it up or letting it overlap another scene.

After defining `PROMO_TOTAL_FRAMES`, add the hard runtime guard:

```ts
if (PROMO_TOTAL_FRAMES >= 60 * PROMO_FPS) {
  throw new Error("KinShieldPromo must be shorter than 60 seconds.");
}
```

- [ ] **Step 4: Bind subtitle copy to the canonical narration**

In each scene component, import the JSON narration and replace the matching
hard-coded `SubtitleBar` strings with the appropriate `lines` entries:

```ts
import narration from "../narration.json";
```

For example, `Scene3Layer1.tsx` uses
`narration.tracks.scene3_layer1.lines[0]` and `[1]`. Use the corresponding
track in each other scene. In `Scene4Layer2.tsx`, also use
`narration.tracks.scene4_alert.lines[0]` for the phone's spoken alert card.
Keep subtitle start/end values within the shorter scene and align the alert
caption with the measured voice track.

- [ ] **Step 5: Retiming scene choreography**

Keep all seven scenes and current visual identity, simplify the content that
would otherwise be too dense at the shorter pace, and move every timed event
inside its new scene duration:

- `Scene1Hook.tsx`: retain the three scam examples, replace the long headline with the hook narration, and remove the hero-stat and two secondary-stat cards; finish the remaining animation within 150 frames.
- `Scene2Intro.tsx`: keep the logo and three-layer overview, remove secondary descriptions that repeat later scenes, and reveal all content within 150 frames.
- `Scene3Layer1.tsx`: remove the `BENCHMARKS` list and speed-bar card; retain the scan animation and one clear detection result before frame 270.
- `Scene4Layer2.tsx`: reduce the three `CALL_STEPS` cards to the core risk alert, keep the voice warning and family SOS, and keep everything within 300 frames. Start alert audio after the narrator MP3 duration plus the existing 15-frame pause.
- `Scene5Layer3.tsx`: retain the transfer hold, family block action, and safe timeout; remove repeated technical labels and finish the outcome within 390 frames.
- `Scene6MoMo.tsx`: remove the `NODES` architecture diagram and `PROOFS` metrics row, including the `10M+` and test-count claims; replace them with one concise MoMo integration message and Android/Web labels, revealed within 180 frames.
- `Scene7Outro.tsx`: retain the logo, tagline, and one URL CTA; remove the extra metadata/event copy and finish the final hold within 300 frames.

Do not leave any animation trigger or subtitle end time beyond its enclosing scene.

- [ ] **Step 6: Run TypeScript and lint checks**

Run from `Kinshield-Promotion-Clip`:

```powershell
npm run lint
npm run build
```

Expected: both commands exit with code `0`.

- [ ] **Step 7: Commit the narration and scene cut**

Stage only the files listed in Tasks 1 and 2, including the eight MP3s. Leave
the pre-existing `package-lock.json` change unstaged. Commit with message:

```text
feat: shorten KinShield promo narration and scenes
```

## Task 3: Derive the player duration and verify the rendered runtime

**Files:**
- Modify: `Kinshield-Promotion-Clip\src\app\page.tsx`
- Verify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\theme.ts`

- [ ] **Step 1: Replace the hard-coded player duration**

In `src/app/page.tsx`, derive the displayed seconds from the imported duration and fps:

```tsx
<span className="text-sm font-semibold text-[#64748B]">
  {`${VIDEO_WIDTH} × ${VIDEO_HEIGHT} · ${VIDEO_FPS} fps · ~${Math.ceil(DURATION_IN_FRAMES / VIDEO_FPS)} giây`}
</span>
```

Remove the old `1920 × 1080 · 30 fps · ~94 giây` literal. Keep the existing player dimensions and colors unchanged.

- [ ] **Step 2: Verify the composition frame count**

Run from `Kinshield-Promotion-Clip`:

```powershell
npm run render -- src/remotion/index.ts KinShieldPromo "$env:TEMP\kinshield-promo-55s.mp4"
```

Expected: Remotion renders the `KinShieldPromo` composition without an audio or sequence-duration error.

- [ ] **Step 3: Check the actual file duration**

Run:

```powershell
$probe = '.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe'
& $probe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$env:TEMP\kinshield-promo-55s.mp4"
```

Expected: a duration close to 55 seconds and strictly less than 60 seconds.

- [ ] **Step 4: Review the render and clean the specific temporary output**

Review the opening, all scene transitions, the spoken Layer 2 alert, and the final CTA for clipped narration or captions. Then remove only the known temporary render:

```powershell
Remove-Item "$env:TEMP\kinshield-promo-55s.mp4"
```

Expected: the temporary MP4 is removed; no other output or user files are touched.

- [ ] **Step 5: Commit the player duration update**

Stage only `src/app/page.tsx` and commit with message:

```text
fix: display the actual KinShield promo runtime
```

## Completion criteria

- The composition and player display an approximately 55-second duration.
- The rendered MP4 is under 60 seconds.
- All three protection layers, MoMo integration, and one CTA remain.
- The eight new voice tracks and subtitle lines are synchronized to their scenes.
- Lint and production build pass.
