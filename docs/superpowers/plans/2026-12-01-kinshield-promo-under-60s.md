# KinShield Promo Under-60-Second Cut Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver an approximately 58.5-second KinShield promo composition that remains strictly below 60 seconds and uses only existing media assets.

**Architecture:** Keep the existing seven-scene Remotion composition, images, music, sound effects, and MP3 files. Mute narration in the hook, introduction, and MoMo scenes; retain the Layer 1, Layer 2 (including its warning), and Layer 3 voice tracks; trim playback of the existing outro MP3 after its first tagline. Synchronize scene timings and derive the player duration from the composition.

**Tech Stack:** Next.js 16, Remotion 4, TypeScript, `@remotion/media`.

---

## File map

- Modify `src/remotion/KinShieldPromo/theme.ts` for scene durations and the strict `<60s` guard.
- Modify `src/remotion/KinShieldPromo/scenes/Scene1Hook.tsx` through `Scene7Outro.tsx` to mute selected existing narration, trim outro playback, shorten visual content, and keep remaining animation/subtitles within each scene.
- Do not modify `public/audio` or `public/assets`; do not add or generate media.
- Modify `src/app/page.tsx` to display the duration derived from the composition instead of the hard-coded “~94 giây”.

## Task 1: Cut scene timing around the existing voice tracks

**Files:**
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\theme.ts`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene1Hook.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene2Intro.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene3Layer1.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene4Layer2.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene5Layer3.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene6MoMo.tsx`
- Modify: `Kinshield-Promotion-Clip\src\remotion\KinShieldPromo\scenes\Scene7Outro.tsx`

- [ ] **Step 1: Set the scene frame budgets**

In `theme.ts`, use these raw durations at 30 fps:

```ts
export const SCENE_DURATIONS = {
  scene1Hook: 90,
  scene2Intro: 75,
  scene3Layer1: 465,
  scene4Layer2: 525,
  scene5Layer3: 450,
  scene6MoMo: 60,
  scene7Outro: 180,
} as const;
```

The sum is 1,845 frames. Six 15-frame transitions reduce the composition to
1,755 frames, or 58.5 seconds.

- [ ] **Step 2: Add a hard duration guard**

After defining `PROMO_TOTAL_FRAMES` in `theme.ts`, add:

```ts
if (PROMO_TOTAL_FRAMES >= 60 * PROMO_FPS) {
  throw new Error("KinShieldPromo must be shorter than 60 seconds.");
}
```

- [ ] **Step 3: Keep or omit only the specified existing audio**

In `Scene1Hook.tsx`, remove the `scene1_hook.mp3` audio sequence but keep its
existing sound effect. In `Scene2Intro.tsx`, remove the `scene2_intro.mp3`
sequence but keep the existing sound effect. In `Scene6MoMo.tsx`, remove only
the `scene6_momo.mp3` narration sequence.

Keep the existing audio sequences in `Scene3Layer1.tsx`,
`Scene4Layer2.tsx` (both `scene4_layer2.mp3` and `scene4_alert.mp3`), and
`Scene5Layer3.tsx`. Do not change or replace any file in `public/audio`.

- [ ] **Step 4: Trim only playback of the existing outro**

In `Scene7Outro.tsx`, limit the existing audio sequence to 174 frames after its
6-frame start offset:

```tsx
<Sequence from={6} durationInFrames={174}>
  <Audio src={staticFile("audio/scene7_outro.mp3")} volume={1} />
</Sequence>
```

Keep the first tagline subtitle and visible website CTA; remove the second
spoken-event subtitle because its audio is outside the shortened playback.
Do not edit `scene7_outro.mp3`.

- [ ] **Step 5: Shorten visual content and synchronize captions**

Keep the same scene order, palette, and existing image/media files:

- `Scene1Hook.tsx`: retain the scam examples and concise existing headline; remove the hero-stat and two secondary-stat cards. Remove voiceover subtitle lines that are no longer spoken.
- `Scene2Intro.tsx`: retain the logo and three-layer overview; remove repeated descriptions and voiceover subtitles.
- `Scene3Layer1.tsx`: remove the `BENCHMARKS` list and speed-bar card; retain the existing scan and detection result. Keep its captions within 465 frames.
- `Scene4Layer2.tsx`: simplify the three `CALL_STEPS` cards; retain the risk alert, existing spoken warning, and family SOS. Keep the two audio tracks and captions within 525 frames.
- `Scene5Layer3.tsx`: retain the transfer hold, family block action, and safe timeout; remove repeated technical labels. Keep its captions within 450 frames.
- `Scene6MoMo.tsx`: remove the `NODES` architecture diagram and `PROOFS` metrics row; use the existing MoMo/platform content as a concise visual card. Remove voiceover subtitles.
- `Scene7Outro.tsx`: retain the logo, tagline, and URL CTA; remove the extra metadata/event copy and second subtitle line.

Move every animation trigger inside its scene budget. Do not replace removed
copy with new product claims or add visual/media assets.

- [ ] **Step 6: Run lint and build**

Run from `Kinshield-Promotion-Clip`:

```powershell
npm run lint
npm run build
```

Expected: both commands exit with code `0`.

- [ ] **Step 7: Commit the scene cut**

Stage only the scene files and `theme.ts`. Leave the pre-existing
`package-lock.json` modification unstaged. Commit with message:

```text
feat: cut KinShield promo using existing media
```

## Task 2: Derive the player duration from the composition

**Files:**
- Modify: `Kinshield-Promotion-Clip\src\app\page.tsx`

- [ ] **Step 1: Replace the hard-coded runtime label**

Derive the displayed duration from the existing imported frame count and fps:

```tsx
<span className="text-sm font-semibold text-[#64748B]">
  {`${VIDEO_WIDTH} × ${VIDEO_HEIGHT} · ${VIDEO_FPS} fps · ~${Math.ceil(DURATION_IN_FRAMES / VIDEO_FPS)} giây`}
</span>
```

Remove the old `1920 × 1080 · 30 fps · ~94 giây` literal. Keep the existing
player dimensions and colors unchanged.

- [ ] **Step 2: Commit the player label**

Stage only `src/app/page.tsx` and commit with message:

```text
fix: display the actual KinShield promo runtime
```

## Task 3: Verify the actual rendered runtime and media integrity

- [ ] **Step 1: Render the composition**

Run from `Kinshield-Promotion-Clip`:

```powershell
npm run render -- src/remotion/index.ts KinShieldPromo "$env:TEMP\kinshield-promo-58s.mp4"
```

Expected: Remotion renders without an audio or sequence-duration error.

- [ ] **Step 2: Check the MP4 duration**

Run:

```powershell
$probe = '.\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe'
& $probe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$env:TEMP\kinshield-promo-58s.mp4"
```

Expected: approximately 58.5 seconds and strictly less than 60 seconds.

- [ ] **Step 3: Review the render and confirm source assets are unchanged**

Review the Layer 1/2/3 narration, Layer 2 warning, outro tagline, and all
transitions for clipped speech or captions. Confirm no files under
`public/audio` or `public/assets` were added or modified. Then remove only the
known temporary render:

```powershell
Remove-Item "$env:TEMP\kinshield-promo-58s.mp4"
```

Expected: the temporary MP4 is removed and no other user files are touched.

## Completion criteria

- The composition and player display an approximately 58.5-second duration.
- The rendered MP4 is strictly under 60 seconds.
- All three protection layers, the Layer 2 warning, MoMo visual, and one CTA remain.
- Only existing media is used; source media files remain unchanged.
- Lint and production build pass.
