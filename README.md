# Expedition 33 — JavaScript battle demo

A small, unofficial fan battle demo inspired by Clair Obscur: Expedition 33.
It uses procedural Canvas drawing, turn-based actions, timed parries/dodges,
QTE attack boosts and synthesized Web Audio music and effects.

- [Play the detailed version](https://witali.github.io/Expedition33-JS/)
- [Play the compact version](https://witali.github.io/Expedition33-JS/compact/)

This is a fan demo, not the original game or its engine. Character drawings are
procedural 2D interpretations; official character images are not embedded.

## Play locally

Open detailed/index.html or compact/index.html in a modern browser. The HTML
files are self-contained and need no install or runtime network requests.
Enable the built-in music and effects through an action or the music button.
External soundtrack-file loading was removed at the user's request.

The website's down-arrow button, immediately left of music, downloads the
standalone detailed game ZIP. The downloadable build is recorded under
downloads/. The local full build now meets the 13 KiB ZIP goal.

| Situation | Controls |
| --- | --- |
| Hero turn | F: attack; E: skills; W: potion; Tab: pass |
| Skills | Q / W / E: use slots; Up / Down: select; Enter: use; Esc / Backspace: back |
| Enemy attack | E: parry; Q: dodge |
| Attack QTE | Space at the shrinking ring |
| End screen | R / Enter or Fight Again |

The on-screen action buttons and fan-shaped menu also accept pointer input.
The three main actions fan out beside the hero below face level; skill cards
use parallel rows. Pass and Back remain on the outer controls.
The implemented combat actions use the original PC defaults, including the
context-dependent Q/W/E skill slots and E parry / Q dodge.

## Active version and historical compact snapshot

Development and the **13,312-byte full-ZIP goal** now apply to the detailed
version. Its complete ZIP is **13,312 bytes**, exactly at the limit, preserving
its full scenery, character detail and synthesized sound. There is no remaining
ZIP budget. The structural-context decoder uses about 120 MB of prediction/count
tables while unpacking; physical-phone memory/performance has not been measured.
The website's download button serves this complete standalone archive.

At the user's request, compact/index.html is frozen as a historical snapshot
from commit ec42e03, with its simpler scenery/sound and smaller color palette.
Its last maintained ZIP was **13,001 bytes**. Do not rebuild or update compact
as part of ongoing detailed-version work. Its old build tools remain available
for historical reproduction. The recovered archives remain unchanged under
original-archives/.

See [build instructions](docs/BUILD.md), [browser verification](docs/BROWSER_CHECK.md)
and the [branch catalog](docs/BRANCHES.md).

## GitHub Pages

The Pages workflow prepares detailed/index.html at the site root, the historical
compact/index.html under /compact/, and the reviewed standalone ZIP under
/downloads/. Preparation rejects a stale source/archive pair. Repository
documentation, original archives and unrelated local files are excluded.
