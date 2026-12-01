# KinShield Promotion Clip: Under-60-Second Cut

## Goal

Create a polished cut with a hard runtime below 60 seconds and a target runtime
of approximately 55 seconds. Preserve the core story: the scam risk, all three
KinShield protection layers, MoMo integration, and one clear closing call to
action.

## Current state

The Remotion composition is 2,810 frames at 30 fps, or about 93.7 seconds. It
has seven scenes and separately recorded Vietnamese narration MP3s. The current
narration files total about 89.4 seconds before visual holds and transitions;
the player page also displays a hard-coded approximate duration. Subtitles are
timed in each scene component rather than stored as a separate transcript.

Consequently, shortening only the composition duration would cut off narration.
The reduced cut needs a shorter Vietnamese voiceover and subtitle timings that
match it, followed by revised scene durations.

## Proposed cut

Keep the existing seven-scene visual structure and brand treatment, but tighten
each scene around one message:

| Beat | Approximate window | Retain |
| --- | --- | --- |
| Hook | 0:00–0:05 | A concise scam-risk opener |
| Introduction | 0:05–0:10 | KinShield and its three-layer promise |
| Layer 1 | 0:10–0:19 | On-device message, bill, and QR checks |
| Layer 2 | 0:19–0:29 | Call-risk detection, voice warning, and family alert |
| Layer 3 | 0:29–0:42 | 180-second hold, family decision, and safe timeout |
| MoMo | 0:42–0:48 | Android/Web readiness and a concise integration line |
| Outro | 0:48–0:55 | Brand, tagline, and one CTA |

These are final playback windows, including transitions. Scene frame durations
must account for the existing TransitionSeries overlaps so the total composition
remains about 55 seconds and never reaches 60 seconds.

## Editing principles

- Replace long narration with concise Vietnamese lines while keeping all three
  layers understandable.
- Remove dense benchmarks, supporting statistics, implementation architecture,
  and repeated closing copy; do not replace them with new unverified claims.
- Preserve the current visual palette, identity, and basic scene order.
- Keep the current narration style; do not speed up the existing long MP3s.
- Re-record/generate voiceover for the shortened script and retime the scene
  subtitles to match the new audio.
- Derive the player-page duration from the composition settings instead of
  leaving a manually maintained “~94 giây” label.

## Scope

Included: the KinShieldPromo composition, its scene narration/subtitle timing,
scene durations, and the promotion player’s duration label.

Excluded: redesigning the visual identity, changing product behavior or claims,
adding new scenes, and changing the mobile application.

## Validation

- Confirm the calculated composition duration is below 60 seconds at 30 fps.
- Ensure no narration or subtitle sequence extends past its scene duration.
- Render the Remotion composition and review the beginning/end and scene
  transitions for cut-off speech or abrupt endings.
- Run the project’s lint and build checks.
