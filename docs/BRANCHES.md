# Branch catalog

Snapshot: 2026-12-02. Scope: all local branches and remote-tracking refs known to this repository. Origin is the public GitHub repository; GitHub Pages is configured for the game. Remote heads were verified after the authorized push on this date; no unrelated fetch was performed.

| Branch | Ref type | Status | Purpose |
| --- | --- | --- | --- |
| `codex/full-13k` | Local | Active | Refactor shared CSS, drawing and audio operations and package the complete detailed game within a 13,312-byte ZIP without feature reduction. |
| `codex/living-combo-targets` | Local | Integrated | Refresh Renoir's combo targets before each strike so defeated heroes are excluded; regression checks included and integrated into main. |
| `codex/center-turn-labels` | Local | Integrated | Centered initiative labels, right-handed allied poses and animated forward sword swings; integrated into main. |
| `codex/face-safe-menus` | Local | Integrated | Original-style action fans and parallel skill rows below faces, selection outline removal and Lune scale adjustment; integrated into main. |
| `codex/github-pages` | Local | Integrated | PC combat bindings, compact menus beside all heroes and GitHub Pages deployment; integrated into main. |
| `codex/uniform-text-rendering` | Local | Retained | Improve both demo variants: typography, control hints, battle-end buttons, cast models/faces, status panels and menu attachments; generate a ZIP within 13,312 bytes. |
| `main` | Local | Active | Current game, compact build and GitHub Pages workflow. |
| `origin/codex/full-13k` | Remote-tracking | Active | Reviewed backup of behavior-preserving refactors, exact rendering/audio regression checks and full-build compression measurements. Best full ZIP is 15,391 bytes; the 13,312-byte target remains unmet. |
| `origin/codex/living-combo-targets` | Remote-tracking | Integrated | Reviewed living-target fix and battle regression checks; included in main. |
| `origin/codex/center-turn-labels` | Remote-tracking | Integrated | Reviewed centered labels and right-handed poses/sword swings; included in main. |
| `origin/codex/face-safe-menus` | Remote-tracking | Integrated | Reviewed menu layout, selection outline removal and Lune scale adjustment; included in main. |
| `origin/codex/github-pages` | Remote-tracking | Integrated | Reviewed publication work, including PC bindings and compact hero menus; included in local main. |
| `origin/codex/uniform-text-rendering` | Remote-tracking | Retained | Public backup of the reviewed visual, control and 13 KiB build improvements. |
| `origin/main` | Remote-tracking | Active | Public GitHub main branch containing the current game and Pages workflow. |

Remote-tracking refs reflect the verified public repository on 2026-12-02. Future remote changes require a fresh snapshot.

The five earlier task branches are ancestors of main. The original visual task branch is retained as an approved historical snapshot; the publication branch contains the subsequent PC bindings and compact hero menus. The turn-label branch also includes the later right-handed poses and sword swings. The living-combo-targets branch contains the enemy combo correction and regression checks. The full-13k branch is active and backed up on origin at 3f23729; it is not integrated into main. Its full-feature build remains above the target; published game files retain the preceding main version.
