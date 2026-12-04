# Branch catalog

Snapshot: 2026-12-04. Scope: all local branches and remote-tracking refs known to this repository. Origin is the public GitHub repository; GitHub Pages is configured for the game. Remote-tracking refs were last verified on 2026-12-02; this local-development session did not fetch or authorize publication.

| Branch | Ref type | Status | Purpose |
| --- | --- | --- | --- |
| `codex/unified-action-ui` | Local | Milestone complete | Full detailed ZIP is exactly 13,312 bytes, with identical hashes from two strict builds. Structural compression preserves the game/compiler inputs, numeric precision, scenery and synthesis; unpacking uses about 120 MB of prediction/count tables. All 26 Node checks pass; native browser checks passed 105 layouts, 48 warmed frames and 42-second audio thresholds. Earlier unified commands, character corrections, AP/header alignment and the reviewed ZIP download remain on this branch. External soundtrack loading was removed at the user's request. Compact stays frozen at ec42e03 (last maintained ZIP 13,001 bytes); original archives are unchanged. Local checkpoint 484c87b; not integrated, pushed or deployed. |
| `codex/full-13k` | Local | Integrated | Shared audio/motion refactors, exact behavior checks and reproducible full-build measurements merged into main. Full-feature ZIP remains 15,391 bytes; further compression is still needed. |
| `codex/living-combo-targets` | Local | Integrated | Refresh Renoir's combo targets before each strike so defeated heroes are excluded; regression checks included and integrated into main. |
| `codex/center-turn-labels` | Local | Integrated | Centered initiative labels, right-handed allied poses and animated forward sword swings; integrated into main. |
| `codex/face-safe-menus` | Local | Integrated | Original-style action fans and parallel skill rows below faces, selection outline removal and Lune scale adjustment; integrated into main. |
| `codex/github-pages` | Local | Integrated | PC combat bindings, compact menus beside all heroes and GitHub Pages deployment; integrated into main. |
| `codex/uniform-text-rendering` | Local | Retained | Improve both demo variants: typography, control hints, battle-end buttons, cast models/faces, status panels and menu attachments; generate a ZIP within 13,312 bytes. |
| `main` | Local | Active | Current game, compact build and GitHub Pages workflow. |
| `origin/codex/full-13k` | Remote-tracking | Integrated | Reviewed refactors, rendering/audio checks and full-build measurements now included in main. Best full ZIP is 15,391 bytes; the 13,312-byte target remains unmet. |
| `origin/codex/living-combo-targets` | Remote-tracking | Integrated | Reviewed living-target fix and battle regression checks; included in main. |
| `origin/codex/center-turn-labels` | Remote-tracking | Integrated | Reviewed centered labels and right-handed poses/sword swings; included in main. |
| `origin/codex/face-safe-menus` | Remote-tracking | Integrated | Reviewed menu layout, selection outline removal and Lune scale adjustment; included in main. |
| `origin/codex/github-pages` | Remote-tracking | Integrated | Reviewed publication work, including PC bindings and compact hero menus; included in local main. |
| `origin/codex/uniform-text-rendering` | Remote-tracking | Retained | Public backup of the reviewed visual, control and 13 KiB build improvements. |
| `origin/main` | Remote-tracking | Active | Public GitHub main branch containing the current game and Pages workflow. |

Remote-tracking refs reflect the verified public repository on 2026-12-02. Future remote changes require a fresh snapshot. The unified-action-ui branch has no remote-tracking counterpart in this snapshot.

The six earlier task branches are ancestors of main; codex/unified-action-ui remains local and is not integrated. The original visual task branch is retained as an approved historical snapshot; the publication branch contains the subsequent PC bindings and compact hero menus. The turn-label branch also includes the later right-handed poses and sword swings. The living-combo-targets branch contains the enemy combo correction and regression checks. The full-13k branch is backed up on origin at 3f23729 and integrated through merge commit 1009ada. Main includes its checked refactors, build tooling and regenerated 13,040-byte compact ZIP source; its full-feature build remains above the target. The newer unified interface and character corrections are confined to the local task branch. Experimental palette reduction and clothing-detail simplifications are not included in the full build.
