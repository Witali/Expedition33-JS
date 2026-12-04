# Branch catalog

Snapshot: 2026-12-04. Scope: all local branches and remote-tracking refs known to this repository, fetched before the user-authorized main/Pages update. Origin is the public GitHub repository. Main now integrates the completed full-game milestone; only main is selected for the release push.

| Branch | Ref type | Status | Purpose |
| --- | --- | --- | --- |
| `codex/unified-action-ui` | Local | Integrated | Source checkpoint 484c87b merged into main by fc06369. Full detailed ZIP is exactly 13,312 bytes; two strict builds had identical hashes. Structural compression preserves numeric precision, scenery and synthesis; unpacking uses about 120 MB of tables. All 26 Node checks pass, including after the merge; native checks passed 105 layouts, 48 frames and 42-second audio thresholds. Includes unified commands, character corrections, aligned AP/header icons and the website ZIP download. External soundtrack loading was removed at the user's request. Compact stays frozen at ec42e03 (last maintained ZIP 13,001 bytes); original archives are unchanged. Task branch retained locally. |
| `codex/full-13k` | Local | Integrated | Shared audio/motion refactors, exact behavior checks and reproducible full-build measurements merged into main. Full-feature ZIP remains 15,391 bytes; further compression is still needed. |
| `codex/living-combo-targets` | Local | Integrated | Refresh Renoir's combo targets before each strike so defeated heroes are excluded; regression checks included and integrated into main. |
| `codex/center-turn-labels` | Local | Integrated | Centered initiative labels, right-handed allied poses and animated forward sword swings; integrated into main. |
| `codex/face-safe-menus` | Local | Integrated | Original-style action fans and parallel skill rows below faces, selection outline removal and Lune scale adjustment; integrated into main. |
| `codex/github-pages` | Local | Integrated | PC combat bindings, compact menus beside all heroes and GitHub Pages deployment; integrated into main. |
| `codex/uniform-text-rendering` | Local | Retained | Improve both demo variants: typography, control hints, battle-end buttons, cast models/faces, status panels and menu attachments; generate a ZIP within 13,312 bytes. |
| `main` | Local | Active | Integrated detailed game, frozen compact snapshot, reviewed 13,312-byte full-game download and GitHub Pages workflow. The user authorized pushing this release to update the site. |
| `origin/codex/full-13k` | Remote-tracking | Integrated | Reviewed refactors, rendering/audio checks and full-build measurements now included in main. Best full ZIP is 15,391 bytes; the 13,312-byte target remains unmet. |
| `origin/codex/living-combo-targets` | Remote-tracking | Integrated | Reviewed living-target fix and battle regression checks; included in main. |
| `origin/codex/center-turn-labels` | Remote-tracking | Integrated | Reviewed centered labels and right-handed poses/sword swings; included in main. |
| `origin/codex/face-safe-menus` | Remote-tracking | Integrated | Reviewed menu layout, selection outline removal and Lune scale adjustment; included in main. |
| `origin/codex/github-pages` | Remote-tracking | Integrated | Reviewed publication work, including PC bindings and compact hero menus; included in local main. |
| `origin/codex/uniform-text-rendering` | Remote-tracking | Retained | Public backup of the reviewed visual, control and 13 KiB build improvements. |
| `origin/main` | Remote-tracking | Active | Public GitHub main branch containing the current game and Pages workflow. |

Remote-tracking refs reflect the repository fetched on 2026-12-04 before this release push. Future remote changes require a fresh snapshot. The unified-action-ui branch has no remote-tracking counterpart; the requested push selects main only, with no tags or extra branches.

All seven task branches are ancestors of main. Earlier task refs retain the published visual, PC-binding, weapon-animation and living-target checkpoints. The older full-13k branch is backed up at 3f23729 and was integrated by 1009ada. The later unified-action-ui milestone is integrated by fc06369: main now contains the corrected detailed renderer, full synthesis, unified controls, frozen compact history and complete 13 KiB ZIP. Experimental palette reduction and clothing-detail simplifications are excluded from that full build.
