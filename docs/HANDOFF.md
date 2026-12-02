# Expedition33-JS development handoff

Snapshot: 2026-12-02. Local repository: `D:/Work/Expedition33-JS`.
Private backup: https://github.com/Witali/Expedition33-JS . Branch: `main`.

## Scope and recovered state

The user asked to recover the JavaScript game inspired by Expedition 33 from
ChatGPT, save sources on drive D, initialize Git, back it up privately, and
create a dedicated Codex project/chat with a concise handoff. This transfer does
not request a new game feature. Load the context and wait for the user's task.

Two self-contained HTML variants were recovered: `detailed/index.html` and
`compact/index.html`. Each contains its JavaScript, CSS and canvas rendering.
Original source archives are preserved unchanged under `original-archives/`:
`exp33_sword_fan_detailed.zip` and `exp33_sword_fan_13k.zip`.
The last recovered revision is described as the corrected Maelle sword and
fan-shaped action menu. This is a fan battle demo, not the original game's
engine or a full game conversion.

The detailed source contains a 960x540 canvas battle with Maelle, Verso and
Lune against Renoir, turn order, HP/AP, attacks, skills, potions, pass, timed
boosts/QTE, parry/dodge, victory/defeat and restart. It also contains synthesized
music/effects, optional local audio-file loading, fullscreen controls and
responsive touch/landscape layouts. These are source observations, not new
playthrough or browser-validation results. Preserve both variants until the
user chooses which to develop.

## Launch and controls

Open `detailed/index.html` in a browser for the detailed variant, or
`compact/index.html` for the smaller variant. No package-manager install or
build step is specified in the recovered package. For browser verification,
prefer the built-in in-app browser and a local static server if file access
requires it. Audio behavior should be checked after a user gesture.

Detailed controls: Z/Space attack or QTE; V skills; B potion; N pass; X parry
and C dodge on enemy turns; arrows or 1-4 select; Escape/Backspace returns
from skills. Touch/pointer buttons and the fan menu are also implemented.

## Verification and next work

Both ZIPs were checked for integrity; recovered HTML files match their archive
copies. Source was not modified during recovery. No new browser playthrough,
audio quality check or automated gameplay test was performed in that session.
Before implementing a future user-selected change, verify the selected baseline
in a browser and record the tested behavior separately from code inspection.
Do not infer a larger redesign or publish a website from this handoff request.

## Repository and privacy rules

Git recovery and the private GitHub backup are complete. Private conversation
URLs were removed throughout outgoing history; verified original Git bundles
remain local outside the uploaded repository. See `START_HERE.txt` and
`docs/RECOVERY_PRIVACY.md`. Do not upload private bundles, credentials, locally
selected audio files or unrelated chat history.

Inspect staged content before focused commits and all newly outgoing history/
refs before uploads. Redact/exclude sensitive information; intentional
disclosure requires two separate explicit confirmations of specific data and
destination. Standard Git author/committer attribution is already authorized.
Maintain `docs/BRANCHES.md` on main for branch changes. Future task worktrees
belong under repository-root `.worktree/`, each on its own branch. Preserve
unrelated changes. Reply to the user in Russian and communicate with other
agents or Codex chats in English; do not message other chats without consent.

## Development follow-up (2026-12-02)

The recovered-state statements above describe the initial transfer. Subsequent
user-authorized development is on codex/uniform-text-rendering: typography,
controls, end screens, all four character figures/faces, status-panel placement
and fan-menu attachments were revised. A generated compact build now shares
these changes and meets the 13,312-byte ZIP target. See BUILD.md for its source
ownership and build command, and BROWSER_CHECK.md for observed behavior. The
original archives remain unchanged.

## GitHub Pages publication

The user subsequently authorized making the repository public and publishing
the current game on GitHub Pages. See README.md for the playable links. The
Pages workflow on main uploads only the detailed and compact HTML files. Local
private conversation exports, recovery bundles, credentials and player-chosen
audio files remain excluded from Git and deployment.
