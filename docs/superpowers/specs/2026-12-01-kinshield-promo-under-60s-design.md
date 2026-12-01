# KinShield Promotion Clip: Under-60-Second Cut

## Goal

Create a polished cut with a hard runtime below 60 seconds and a target runtime
of approximately 58.5 seconds. Preserve the core story: the scam risk, all three
KinShield protection layers, MoMo integration, and one clear closing call to
action. Use only the media assets already in the project; do not generate or add
new audio, images, or video assets.

## Current state

The Remotion composition is 2,810 frames at 30 fps, or about 93.7 seconds. It
has seven scenes and existing Vietnamese narration MP3s totaling about 89.4
seconds before visual holds and transitions. The player page also displays a
hard-coded approximate duration. Subtitles are timed in each scene component.

The current narration cannot all fit under one minute. Keep the existing voice
tracks for Layers 1, 2, and 3, including the Layer 2 warning; use only the first
tagline from the existing outro track. Omit spoken narration in the hook,
introduction, and MoMo scenes while retaining their existing visuals, music,
and sound effects. Trim audio playback within the composition; do not alter or
replace source MP3s.

## Proposed cut

Keep the existing seven-scene visual structure and brand treatment, but tighten
each scene around one message:

| Scene | Raw duration | Audio treatment |
| --- | ---: | --- |
| Hook | 90 frames | Existing visual and sound effects; omit hook narration |
| Introduction | 75 frames | Existing visual and sound effects; omit intro narration |
| Layer 1 | 465 frames | Keep the existing full narration |
| Layer 2 | 525 frames | Keep existing narration and warning audio |
| Layer 3 | 450 frames | Keep the existing full narration |
| MoMo | 60 frames | Existing visual only; omit MoMo narration |
| Outro | 180 frames | Play only the first tagline from the existing MP3 |

At 30 fps, these scene durations total 1,845 frames. Six 15-frame transitions
reduce the final composition to 1,755 frames, or 58.5 seconds. Scene durations
include enough room for retained narration; no retained speech may be cut off.

## Editing principles

- Use only current media files and keep their contents unchanged.
- Keep the full Layer 1, Layer 2, and Layer 3 narration and the Layer 2 warning.
- Mute the hook, introduction, and MoMo narration tracks; trim only playback of
  the outro track after its first tagline.
- Remove dense benchmarks, supporting statistics, implementation architecture,
  and repeated closing copy; do not replace them with new unverified claims.
- Preserve the current visual palette, identity, and basic scene order.
- Do not speed up, regenerate, edit, or replace existing MP3s.
- Keep subtitles synchronized with the retained audio and remove captions for
  narration tracks that are no longer played.
- Derive the player-page duration from the composition settings instead of
  leaving a manually maintained “~94 giây” label.

## Scope

Included: the KinShieldPromo scene durations and playback of existing audio,
scene visuals/subtitles, the strict runtime guard, and the promotion player’s
duration label.

Excluded: creating or editing media assets, changing the visual identity,
changing product behavior or claims, adding new scenes, and changing the mobile
application.

## Validation

- Confirm the calculated composition duration is below 60 seconds at 30 fps.
- Ensure all retained narration and subtitle sequences end within their scene.
- Verify that no source media file was modified or added.
- Render the Remotion composition and review the beginning/end and scene
  transitions for cut-off speech or abrupt endings.
- Run the project’s lint and build checks.
