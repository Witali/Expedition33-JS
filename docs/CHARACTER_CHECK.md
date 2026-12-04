# Character contour check — 2026-12-03

Local work on `codex/unified-action-ui`; no publication or upload.

Compared the native Canvas heads at four times their normal scale and in the
battle scene using the built-in browser. The previous silhouette projected to
a point beside the existing nose line on Verso, Lune and Renoir. The outer
cheek now follows a continuous curve; the small visible ear has a rounded rim.
The internal nose features and, at that revision, all head positions were retained. Maelle's head
rendering operations remain exactly unchanged.

Moved Lune's right-side wave behind her face and retained a narrow front lock.
Both eyes and the cheek remain visible. Shortened the men's back-hair contour
so it no longer forms a hood below their beards. Both beards are painted after
the front hair. Neck/collar connections from the preceding check are retained.

Visual references inspected:

- [Official character portraits: Lune, Verso and Renoir](https://www.expedition33.com/overview/characters).
- [Lune model and face render by Alan Reynaud, Sandfall's lead character artist](https://reynaudalan.artstation.com/projects/V209JN).

These references informed the contour and layer corrections. No external image
or model is included in the game; the figures remain procedural Canvas art.

Regression checks cover the men's back-hair height and beard ordering, Lune's
foreground hair against eye/cheek landmarks, the smooth cheek contour, fixed
head positions, sleeve/torso order and Maelle's neck overlap while breathing.
Original world, sword-effect and audio operation fixtures remain unchanged;
their reference adapter excludes the explicitly requested character changes.

Follow-up: at the user's request, Renoir's head is now four model units lower
(`-154 + bob` to `-150 + bob`). This shortens the visible neck above the collar
while retaining the existing breathing motion and neck overlap. Inspected the
connection in the built-in browser and rebuilt both variants. The original
operation fixtures are unchanged; the reference adapter restores this explicit
pose change only for comparisons with the historical world/audio baseline.
