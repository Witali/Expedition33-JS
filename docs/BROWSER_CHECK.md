# Detailed demo browser check

Date: 2026-12-02. Scope: `detailed/index.html` on
`codex/uniform-text-rendering`, including the typography and scenery-caption
changes. Checked in the built-in in-app browser through a loopback-only HTTP
server serving this HTML file. No external hosting or publication was used.

## Typography and scenery

Visually checked the normal HUD, centered battle notices, skill menus, victory
and defeat screens. The text helper now draws complete strings using native
Canvas letter spacing where supported, preserving whole-string alignment and
kerning. The optional `THE PAINTRESS` caption below the glowing 33 is removed.
The glowing number remains. This initially applied to the detailed variant; the compact follow-up below
includes these changes too. Original archives are unchanged.

## Battle

- Normal attack with Space dealt 19 damage and added one AP. A separate Z
  attack was parried by Renoir and caused a nine-HP retaliation.
- Skills spent AP; unaffordable skills were disabled in the button menu.
- Perfect QTEs produced 46 damage for Verso's Slash, 69 for Lune's Fire Rain,
  and 104 for Verso's Breakthrough.
- Lune's Healing Light restored 44 HP to each living party member. A potion
  restored 48 HP to the acting hero and reduced the shared count.
- Passing added AP and advanced the turn order.
- Missed defense caused individual and party damage. Successful X parries
  added AP; fully parried sequences triggered 66-damage counterattacks.
- Successful C dodges protected the whole party from an area attack.
- Reached both victory and defeat through normal UI actions; restart worked
  through the button, R after defeat, and clicking the canvas after victory.

Repeated key presses were used to exercise defense timing windows reliably.
This verifies the mechanics, not their difficulty for a human player.

## Controls and layout

Exercised Z, Space, V, B, N, X, C, Down, Escape and numeric skill shortcuts 2
and 3, plus action buttons and fullscreen entry/exit. Inspected portrait and
landscape desktop layouts. Physical touch controls were not tested.

Follow-up on the same date resolved the two control issues found in the first
check:

- Hints now match the current state: normal actions, skill selection,
  defense, QTE or waiting. Skill buttons show the direct shortcuts 1-3.
  Up/Down changed the selected skill, Enter executed it, Space resolved its
  QTE, and Backspace returned to the main menu in the follow-up browser check.
- Victory and defeat immediately replace the action controls with one enabled
  `FIGHT AGAIN` button; the three unused action buttons are hidden and
  disabled. The footer and canvas show restart instructions. Reached both
  outcomes again through gameplay. Clicking the button after defeat and
  pressing Enter after victory restored all four normal action buttons.
  Pressing V on an end screen did not accidentally restart the battle.

## Character visual follow-up

Maelle and Lune now have connected torsos, hips and legs, fitted waists,
narrower coat tails and more distinct footwear. Maelle uses a dark and violet
uniform with short asymmetric tails, auburn ponytail and boots. Lune uses a
charcoal coat with gold seam work, cropped trousers and bare feet. The party
stands higher in the frame so the health panels no longer cover the feet.

References viewed: [official character model sheets](https://www.expedition33.com/post/cosplay-guides)
and a [Maelle gameplay screenshot](https://www.vaudevillegho.st/criticizing-expedition-33s-fencing-postures/).
The demo retains its procedural Canvas rendering; no reference images were
embedded or added as runtime dependencies.

Visually checked idle figures, Maelle's attack, defense movement and Lune's
Fire Rain with a successful Space QTE (69 damage). No errors or warnings
appeared in the captured browser console during these checks.

## Sound

The sound toggle changed between enabled and disabled labels and back. No
errors or warnings were reported in the captured browser console during the
check. Source inspection shows synthesized Web Audio music and effects.

The available browser interface does not provide an audio listening or
loopback capture channel. Audible playback, volume, clipping and musical
quality therefore remain unverified. No local soundtrack file was selected
or uploaded.

## Full cast and menu attachment follow-up

Maelle, Verso, Lune and Renoir now share individually drawn facial features
between battlefield figures and HUD portraits. Costumes and hair were compared
with the [official model sheets](https://www.expedition33.com/post/cosplay-guides)
and [official portraits](https://www.expedition33.com/overview/characters).
Renoir carries a grounded cane; Verso's sword points outward instead of crossing
his chest. Maelle's pelvis and thighs are rounded and closer together, with
narrower lower legs. These remain small procedural 2D interpretations, not
imported official models.

Checked Verso's idle sword and Slash attack, all four idle faces, and the party
status panels centered beneath their matching figures. Fan-menu connector dots
now use the scene camera transform, individual model scale and idle bobbing;
each dot sits on the acting hero's shoulder. Lune's card angles also keep
neighboring action and skill names visible. Visually checked both actions and
skills for Maelle, Verso and Lune. No captured console errors or warnings.

## Generated compact build

Loaded the actual packed compact/index.html through the loopback server in the
built-in browser. Checked the shared models and status panels in landscape and
portrait layouts, numeric skill selection, a perfect Maelle Fencing Fury QTE
(64 damage), passing, potion use, timed X parries and counterattacks. Reached
victory with five counterattacks after that skill; reached defeat in a separate
run by leaving attacks undefended. The end-screen button/hidden controls and
Enter restart restored normal battle actions. Repeated presses were used for
functional defense checks, as in the detailed run.

The compact sound button toggled off and on without captured console errors
or warnings. Audible playback remains unverified for the same tooling reason
described above. The actual ZIP was 13,268 bytes, with one root index.html;
packing decoded to the same parsed program and ZIP extraction matched the HTML
byte for byte. See BUILD.md for commands and size details.

## Maelle costume correction

Compared the highlighted waist area with the official Maelle cosplay model
sheet again. Removed the invented scalloped lower outline below the belt; the
trouser area now continues without a separate jacket-hem border. The long
side/back coat panels remain. The visible ponytail extension is omitted in the
current front-facing battlefield figure and matching HUD portrait, with its
stray highlight shortened to the hair outline.

Visually checked the detailed and generated compact versions in the built-in
browser. The compact console reported no errors or warnings. Syntax, packed
program structure and ZIP extraction checks passed; the updated ZIP is 13,232
bytes with 80 bytes remaining. This was a visual correction; the previously
recorded battle checks were not repeated.

## PC combat key bindings

The active bindings now follow the original keyboard combat scheme: F attack,
E skills/parry, W potion, Q dodge, Tab pass, Space QTE, and Q/W/E for skill
slots. Arrow selection, Enter confirmation and Escape/Backspace return remain
available. Letter controls use KeyboardEvent.code so their physical positions
remain consistent across keyboard layouts; a non-Latin OS layout was not
exercised in this browser check.

Reference: the [firsthand PC keybind guide and game settings screenshot](https://primagames.com/tips/clair-obscur-expedition-33-complete-controls).
Only actions implemented by this demo are mapped.

Checked the detailed version: E opens skills, W selects Spark, Space gives a
perfect QTE (38 damage); F performs a normal attack; E parries and Q dodges
enemy strikes; W on the main menu spends one potion. In the packed compact
version Q selects Fencing Fury (64 damage with Space), E selects Virtuose
Stance (51 with Space), and five native Tab passes plus E parries reached
victory. R restarted afterward. Repeated defense presses were used to test
functionality rather than human timing difficulty. Button, fan-card, QTE and
footer prompts were updated together.

## Mirrored Lune fan

Lune's action and skill cards now use mirrored angles and wider vertical
spacing, fanning left from her shoulder. Connector endpoints include each
card's rotation. The heading is placed left of the upper card, and label width
is limited before the AP badge so long skill names remain readable.

Visually checked both menus in the detailed and packed compact variants.
Clicked the reflected Ice Lance card directly on the compact canvas; the
correct skill started and a Space QTE produced 45 damage. No captured console
errors or warnings. The rebuilt complete ZIP is 13,293 bytes, with 19 bytes
remaining. Packed-program and ZIP extraction checks passed.

## Fan menus beside every hero

The user superseded the mirrored-Lune layout: all three heroes now use a
compact fan immediately to their right, including Lune between the party and
Renoir. Connecting curves, shoulder dots and the duplicate action heading were
removed. Card placement uses the hero's projected scene position and model
scale; titles retain space before the AP badge.

Visually checked actions for Maelle, Verso and Lune, plus the skill menu, in
the detailed browser version. Checked the packed compact version and clicked
Lune's relocated Ice Lance card; it launched the expected skill and a Space
QTE dealt 45 damage. No captured console errors or warnings. The complete ZIP
is 13,094 bytes, with 218 bytes remaining; decoder and ZIP checks passed.

## Content-sized fan cards

Each fan card measures its title and subtitle using their actual fonts, adds
text padding and any AP badge, and shrinks within the existing maximum width.
The measured width also controls hit testing and the unaffordable-skill overlay.
Visually checked short/long action and skill names plus AP badges in the packed
compact version, including Verso's disabled skills. Clicking the narrower Slash
card started its skill. No captured console errors or warnings. The shared
renderer is used by both variants. The current ZIP is 13,143 bytes (169 free);
syntax, decoder and archive checks passed.

## Live GitHub Pages verification

The user-authorized public release is available at
https://witali.github.io/Expedition33-JS/ and
https://witali.github.io/Expedition33-JS/compact/. Both returned HTTP 200 and
matched their reviewed local HTML files byte for byte. Anonymous GitHub API
access confirmed that Witali/Expedition33-JS is public.

Pages workflow run 46954051494 completed successfully for commit
5740063115e1c9256503357e9b2054772311d41f. The first run uploaded the artifact
but could not discover its metadata; explicit contents/actions read permissions
were added to the deployment job before the successful run.

Opened both live versions in the built-in browser. E opened the detailed skill
menu; in the packed compact game E then Q selected Fencing Fury and a Space
QTE dealt 64 damage. No captured browser console errors or warnings. Returned
the single retained game tab to the detailed public URL and closed the old
local preview tab. Audible sound quality remains unverified as stated above.

## Menus clear of neighboring faces

Raised the action/skill fan and changed the card angles so the outward edges
sweep above the neighboring heads. Verso's fan is raised a further 14 canvas
pixels to leave additional space above Maelle's head. The cards remain to the
right of the acting hero, with their existing content-sized widths and AP
badges; connecting lines/dots remain absent.

Visited all three hero turns and inspected actions and skills in the detailed
and generated compact variants, including the long Virtuose Stance,
Breakthrough and Healing Light cards. Maelle's menu leaves Lune's face clear,
Verso's menu leaves Maelle's face clear, and Lune's menu leaves Renoir's face
clear. The final extra Verso offset was rechecked in the compact skill menu.
Clicked the repositioned Healing Light card on the compact canvas; it launched
the correct skill, and a Space QTE was followed by 44 HP restored to each
living hero. No captured console errors or warnings. Syntax, packed-program
and ZIP checks passed. The current contest ZIP is 13,153 bytes (159 free).

## Original-game menu layout follow-up

This supersedes the raised, converging cards above. The original main menu
shows three short Items / Skills / Attack strips spreading beside the hand;
the skill menu uses parallel inclined rows. Skip Turn and Back are separate
controls. Visual references: the [main-menu gameplay screenshot in this
review](https://tvsonic.medium.com/clair-obscur-expedition-33-review-ef80ff7203ca)
and the [official press screenshot of the skill menu](https://images.rpgsite.net/image/da49c9a1/142618/original/Clair-Obscur-Expedition-33_20241016_03.png).
No reference images were added to the game or repository.

The demo now uses three content-sized main cards in that order, fanning to the
right below neighboring faces, and three parallel skill cards with AP costs.
Pass and Back remain on the outer buttons and their Tab / Esc / Backspace
bindings. Inspected both menus for Maelle, Verso and Lune in the detailed
browser version: all neighboring faces remained visible. Clicking the top
Item card reduced the potion count from three to two; clicking Verso's bottom
Attack card dealt 24 damage, confirming the reordered pointer targets.

Inspected the generated compact skill menu and clicked the first Fencing Fury
card on the canvas. Space produced a perfect QTE for 64 damage (Renoir
360 to 296 HP). No captured console errors or warnings. Syntax, packed-program
structure and ZIP extraction checks passed. The complete ZIP is 13,087 bytes,
leaving 225 bytes of the 13,312-byte budget.

## Selection outline removal

Removed the tall oval and its ground ring from all three hero selection
markers. The active hero remains indicated by the status-panel border and
action-menu position. Heroes currently have no shield mechanic; Renoir's
existing blue outline still depends on his active parry stance, not selection.
Visually checked the detailed and packed compact opening screens without the
selection oval. No captured console errors or warnings. Build, packed-program
and ZIP checks passed: 13,004 bytes, with 308 bytes remaining.

## Lune scale follow-up

Increased Lune's uniform body scale from 0.99 to 1.08, matching Verso's scale
while preserving her proportions and ground position. Inspected the detailed
opening action and skill menus, plus the compact opening and Lune's own action
and skill menus. Lune is now approximately Verso's height, neighboring faces
remain visible, and status panels still sit under the corresponding heroes.
No captured console errors or warnings. Syntax, packed-program structure and
ZIP checks passed: 13,002 bytes, with 310 bytes remaining.

## Symmetric initiative labels

Centered TURN ORDER and EXPEDITION VS RENOIR on the six-diamond row's midpoint
(canvas x=402). Their middle baselines sit 34 pixels above and below the row
center at y=60. Visually checked both generated compact and detailed opening
screens in the built-in browser; the labels form a centered stack with the
turn-order diamonds. No captured console errors or warnings. Syntax, decoder
and ZIP checks passed: 13,008 bytes, with 304 bytes remaining.

## Right-handed allied poses and sword swings

Moved Maelle's and Verso's sword arms and Lune's casting arm to their anatomical
right, swapping the free arms accordingly. Their faces, clothing details and
Renoir's already right-handed cane retain their orientation. Both swords lean
toward the enemy at rest. Shoulder and wrist rotations now turn the blades
through a forward slash during attacks; Verso's body lunge returns smoothly
to its resting height.

Inspected detailed idle poses and both sword attacks in the built-in browser:
Maelle's normal attack dealt 19 damage and Verso's dealt 24. Lune's right-hand
Ice Lance reached the QTE. Rechecked the final idle poses and moving blades in
the detailed game, plus Maelle's forward slash in the packed compact build.
No captured console errors or warnings. Syntax, decoder and ZIP checks passed:
13,006 bytes, with 306 bytes remaining.

The detailed scenery always draws its two floating islands. The generated
compact scenery omits them under the existing size-saving policy; switching
between the two preview URLs explains the observed change in background.

## Living targets during enemy combos

Before each subsequent combo strike starts its wind-up, area targets are
refreshed from the living party and a defeated single target is replaced with
a survivor. The current telegraphed strike is not redirected mid-wind-up.
This also prevents later parries awarding AP to heroes who fell earlier in
the same combo.

Four Node regression checks cover death during an area combo, a stale single
target, parry AP for survivors and immediate defeat when nobody survives.
Three checks fail against the preceding source and all four pass after the
fix. Run them with npm test.

Reproduced the case through normal controls in the packed compact browser
game: passed Maelle and Verso, used potions on Lune and then Maelle, and let
the fourth enemy combo hit. After Verso and Lune fell on its second strike,
the third strike displayed TARGET: MAELLE and only her target ring; both
defeated heroes remained at 0 HP. No captured console errors or warnings.
Syntax, decoder and ZIP checks passed: 13,038 bytes, with 274 bytes remaining.

## Full-feature compression candidate

The full candidate remains over the contest budget: 15,613 bytes with 7-Zip,
15,391 after ECT. Its publication is not part of this check.

Opened the packed full candidate in the built-in browser. The initial detailed
scenery, figures and status panels rendered. Skills opened with the expected
Q/W/E labels; Escape returned to the action menu, F started an attack, and the
following enemy turn displayed a living target. Renoir's HP changed from 360
to 341. This was a short smoke check, not a complete victory/defeat playthrough.

Compared computed CSS properties for 23 page/control selectors across six
viewport sizes, normal and simulated fullscreen layouts, and default, active
and disabled button states. The only differences were equivalent zero values:
0% versus 0px at a radial-gradient origin and background positions. No layout
or color difference was found in this matrix. Native fullscreen interaction,
local soundtrack selection and audible output were not rechecked in this pass.

The source-level operation baseline and the instrumented Closure/Terser output
matched exactly for the tested rendering, sword animations and reachable audio
events. This validates those event sequences, not physical-device sound quality.

## Unified commands and character connections (2026-12-03)

Local-only work on codex/unified-action-ui. The original archives are unchanged.
The detailed and compact builds share one native command-button interface and
stylesheet. Desktop commands form a fan beside the active hero; portrait
screens use a two-column grid and short landscape screens use side rails.
The Canvas command-card renderer and its separate hit testing were removed.

The user requested corrected neck/hair layering and costume connections for
Lune and Verso, and more neck overlap behind Maelle's head. Allied head positions
retain their previous values. Back hair is behind the neck and face; Verso's
beard is drawn after front hair. Neck geometry overlaps the jaw rather than
moving the heads. Free sleeve roots are painted before the torso fronts,
interior shoulder outlines are removed, and shirt/collar panels connect the
costumes beneath the necks. Checked the visible results in the built-in browser.

Original operation fixtures are retained. A reference adapter restores only
the explicitly changed head/body functions when comparing the untouched world,
sword effects and audio against those fixtures. Separate checks cover head
positions, paint ordering, Maelle's breathing overlap and unchanged Maelle
head rendering. Later requested cheek/hair corrections for Verso, Lune and Renoir
are recorded separately in CHARACTER_CHECK.md. The artwork changes are not hidden by refreshing
the old hashes.

Automated input checks exercise real keyboard/pointer handlers before and after
Closure compilation: physical KeyF with a Cyrillic key value, Q/W/E skill
slots for every hero, arrow selection, Enter/Back/Escape, potions, pass, QTE,
parry, dodge and victory/defeat restart. A compiled regression revealed Closure
renaming the unquoted Tab lookup key; the key is now protected and tested.

The browser check page passed 75 combinations of three heroes, five UI states
and five viewports (375×812, 390×844, 844×390, 960×540 and 1280×720). Visible
command bounding boxes remain within the viewport, at least 44 pixels in both
dimensions and clear of the tested face regions. Also visually inspected and
clicked commands in portrait and short landscape layouts. These are simulated
viewports and touch-handler checks, not physical-phone tests.

Through ordinary built-in-browser controls, opened/closed skills, passed turns
with Tab, reached Lune, used Healing Light and clicked its QTE boost, used a
potion, restarted and toggled sound. Selected a generated local WAV and observed
the track label change. This was not a full victory/defeat playthrough. Native
fullscreen entry changed the button to WINDOW; the browser released that tab
before exit could be verified, so fullscreen exit remains unconfirmed in this pass.

Native 42-second Web Audio output was finite and nonzero. Maximum sample
difference against the original was 4.470348358154297e-8, with RMS difference
7.942425434133706e-10; repeating the unchanged original produced a maximum
difference of 2.9802322387695312e-8 and RMS difference 7.893881384719372e-10. All ten synthesis/scheduling
functions were byte-identical to the baseline, and the exact event oracle also
passed. No listening or physical-device audio-quality judgment was performed.
No captured errors or warnings were present in the final source-page smoke check.

The offline adapter ignores realtime resume requests, which are invalid for an
OfflineAudioContext; its graph and renderer remain native. Packed full-game
Tab pass, skill open/back and pointer attack were also checked in the browser.

The full ZIP is 14,431 bytes after ECT and still exceeds the target by 1,119.
The compact ZIP is 13,117 bytes. These updated measurements include Renoir's
subsequent four-unit head adjustment, visually checked in the built-in browser.
The nine relevant head/world/audio regression checks passed. The compression
goal was paused at that checkpoint. No push or deployment was performed.

## External soundtrack removal (2026-12-03)

The user resumed compression work and explicitly requested removing external
soundtrack loading. Removed its button, file input, object-URL lifecycle,
HTMLAudioElement playback and scheduler handoff. Built-in score synthesis,
music/effect quality, mute control, battle rules and rendering remain unchanged.
The compact builder now shares the sound-toggle handler without an override.

All 19 Node checks passed, including the original exact audio-event baseline,
compiled keyboard/touch actions and instrument-pruning guards. In the built-in
browser the 75 layout cases passed. A 42-second native Web Audio render differed
from the original by at most 4.470348358154297e-8 per sample and RMS
7.923915603843212e-10; repeating the unchanged reference produced maximum
4.470348358154297e-8 and RMS 7.66848100734426e-10.

Checked the packed full game: no file inputs, sound off/on, skills/back, F attack
from the focused canvas and restart. The scene retained the corrected models.
A captured MutationObserver TypeError had no game source location; neither the
source nor compiled game contains that API, so its origin remains unconfirmed.
No listening or physical-device assessment was performed.

Full ZIP: 14,209 bytes after ECT, 222 bytes smaller than the preceding build and
897 bytes over the target. Compact ZIP: 13,113 bytes. The goal remains active;
all other preservation requirements still apply. Nothing was pushed or published.

The subsequent packing-only checkpoint is 14,090 bytes after ECT (778 over the
target). JavaScript AST and ZIP-extraction round trips pass; the compiled game
itself is unchanged. Opened that packed build in the built-in browser and
verified the scene, physical Tab pass and restart.

## Responsive stylesheet consolidation (2026-12-03)

Scoped the fan/skill positioning rules to desktop landscape instead of
resetting them in both mobile layouts. Removed only always-hidden markup and
initial command labels overwritten before the first animation frame. The game
JavaScript is byte-identical to the preceding source revision.

The native browser comparison passed 105 actor/state/viewport combinations
with zero differences in visible element bounds (tolerance 0.001 CSS pixel)
and exact agreement for the sampled fonts, colors, backgrounds, clip paths,
padding, border and opacity values. Both inputs use the actual consolidated
styles. Cases include 375×812, 390×844, 844×390, 960×500, 960×501, 960×540 and
1280×720. The checked generator is available as npm run check:styles.

Full ZIP after ECT: 13,997 bytes, still 685 over budget. Compact ZIP: 13,078 bytes.
No scene, model geometry, color precision or synthesis changes were made.

## Shared gradient and command dispatch (2026-12-03)

All 19 Node checks pass with the shared gradient helper and keyboard dispatch.
Source and compiled command checks now also cover ignored key repeats for
main actions, skills, QTE and restart, and retained repeats for enemy defense.
The original Canvas and audio-event fixtures remain unchanged.

The built-in browser passed the 75 actor/state/viewport layout cases and a
42-second native audio comparison: maximum sample difference
2.9802322387695312e-8, RMS 7.795839010491384e-10. Repeating the unchanged
reference gave the same maximum and RMS 7.786400824719414e-10.

Checked the packed game using actual controls: physical E opens skills,
Backspace returns, F attacks, Tab passes, restart resets the battle, and the
sound button switches off/on. Fullscreen entry and exit both changed the button
label as expected. At 390×844, pointer buttons opened/closed skills and used a
potion. Synthetic touch input remains covered by the Node checks; no physical
phone or listening assessment was performed. The packed game's captured
warning/error log was empty during these checks.

Full ZIP: 13,936 bytes after ECT, 624 over budget. Compact ZIP: 13,022 bytes.
The final helper representation preserves exactly the same drawing operations
as the browser-checked version. No push or publication was performed.

## Shared initialization and generated HTML (2026-12-03)

All 19 Node checks pass after startup and restart share battle initialization.
The original rendering/audio fixtures remain unchanged; cold-start checks verify
all three HP/AP values, initial actor, boss health and potion count.

The native stylesheet comparison covers the actual minified body and processed
CSS: 105 cases, zero differences under the existing 0.001-pixel tolerance.
The separate layout/audio page passed its 75 cases and 42-second native render.
Maximum sample difference was 2.9802322387695312e-8 and RMS
7.741155946842216e-10; repeat-reference RMS was 7.417022388376647e-10 with
the same maximum. This is not a listening or physical-phone assessment.

The complete packed game retained UTF-8, en language, standards mode and the
same viewport metadata despite omitted optional end tags. In-app-browser checks
covered E skills, Backspace, Tab pass, restart, sound off/on and the potion
button. The regenerated compact page also opened, entered/left skills and passed
with Tab; its captured warning/error log was empty. The previously noted
MutationObserver error recurred when navigating from the iframe check page to
the full game, without a game source location; its origin remains unconfirmed.

Full ZIP: 13,891 bytes, 579 over the goal. Compact ZIP: 13,003 bytes.
These changes are local only; no push or publication was performed.

## Shared rectangle drawing and packing search (2026-12-03)

All 20 Node checks pass, including a new pre-refactor operation baseline for
filled overlays, particles, QTE, notices, both endings and a flashing frame.
The compiled drawing comparison includes the same additional states. Existing
rendering and audio fixtures remain unchanged.

The complete packed full game opened in the built-in browser. Actual controls
opened skills with E, returned with Backspace, used a potion, started an F attack,
passed with Tab, restarted and switched sound off/on. Visually inspected the
scene, healing notice and sword trail; this was not a complete victory/defeat
playthrough. Captured warning/error logs were empty in this fresh game tab.

The separate native browser check passed 75 layout cases and the 42-second
Web Audio comparison. Maximum sample difference was 3.725290298461914e-8 and
RMS difference 7.981185967202228e-10. Repeating the unchanged reference produced
maximum 2.9802322387695312e-8 and RMS 8.017122583008362e-10. Synthetic touch
handlers remain covered by the Node checks; no physical-phone or listening
assessment was performed.

Full ZIP: 13,874 bytes, 562 over the goal. Compact ZIP: 13,001 bytes.
Two full builds produced the same SHA-256 recorded in BUILD.md. Nothing was
pushed or published; the full-size acceptance criterion remains unmet.

## Indexed decorative formulas (2026-12-03)

Petals, flowers and floating debris now compute the same seeded attributes
inside their drawing loops. All 20 Node tests pass without changing the
original fixtures, including exact compiled rendering/audio and keyboard/touch
behavior. Both builders pass AST decoding and ZIP extraction checks.

The new npm run check:formulas native browser page compares 48 complete frames
with commit ec42e03: four times, three parallax positions and idle/all three
hero attack states. A separate unchanged-reference render acts as a control.
Cold contexts differed by at most 2/255 in the first two frames, including the
unchanged control. After equal warmup, both comparisons had zero differing
pixel bytes. An initial test-page version also accidentally scheduled extra
animation loops; animation scheduling is now disabled only in its test hook.

Diagnostic median scenery times were approximately 0.99 ms before and 0.97 ms
after in this run, with large scheduling outliers. They do not establish a
speedup or a physical-phone performance guarantee. Rendering, object counts,
model geometry and color precision are unchanged; audio code is untouched.

Full ZIP is 13,803 bytes, 491 over the goal. A temporary compact regeneration
measured 12,973 bytes, but the user subsequently requested retaining compact as
history. Its committed 13,001-byte snapshot is preserved without this update.
These changes remain local and unpublished.

## AP alignment (2026-12-03)

The user requested aligning action-point diamonds with the HP-value row and the
health bar's right edge. All three hero panels share the same alignment helper.
Visually checked the actual packed full game in the built-in browser. The row
ends at the bar edge for all heroes; counts through the nine-AP cap are covered
by the new bounds check. All 21 Node tests pass.

Original world fixtures are unchanged. A narrow adapter restores only the
requested AP placement when comparing the rest of the HUD/world against old
fixtures; the native formula checker uses the same explicitly scoped adapter.
Full ZIP is now 13,823 bytes, 511 over the goal. Compact remains frozen.

## Website download button (2026-12-03)

Added a download link immediately left of music. In the built-in browser its
28×28 bounds share the music button's top edge and sit to its left. Clicking it
completed a native ZIP download. The fresh page's captured warning/error log was
empty. The reviewed archive is 13,823 bytes and contains only index.html; ZIP
extraction and packed-script decoding passed, with no sensitive-data findings.

The link is a website transport control and is excluded from the standalone
game ZIP, whose hash remains unchanged. A build manifest binds the download to
its source and HTML; site preparation rejected both a stale source record and
an altered ZIP record, then accepted the restored correct pair. The future
Pages workflow stages that checked pair and the historical compact snapshot.
No push, workflow dispatch or publication was performed.

The user then requested centering the three header icons. They now share
28×28 buttons, zero padding, centered flex alignment, 16-pixel icons and a
16-pixel line height. Native computed styles and a screenshot confirmed the
alignment, including after switching sound off/on. Rebuilt and reviewed the
download artifact: full ZIP is 13,847 bytes, 535 over the goal. The extra header
styling is retained as requested; compact is unchanged.

## Full-only private symbol packing (2026-12-04)

All 22 Node checks pass, including physical keyboard/touch actions after full
compilation and symbol packing, exact Canvas/audio operations and public-key/
platform-selector guards. Only private state/DOM names are normalized by test
adapters; the game is not given those expanded names at runtime. Original
rendering/audio fixtures are unchanged.

The native packed check compares real source and compiled DOM/CSS: 105 layout
cases had zero differences and 48 warmed complete frames had zero differing
pixel bytes. The repeated-source pixel control also matched exactly. It uses
numeric case arguments instead of exposing private state names to its host.

Full ZIP: 13,741 bytes, 429 over the goal. Repeated maintained builds produced
the same ZIP hash recorded in BUILD.md. Download and site-preparation hashes
match, the archive contains only index.html, and its decoded payload review
found no sensitive data. Compact remains frozen; nothing was pushed or published.

The subsequent Q/E audit confirmed E parry and Q dodge in both the source and
compiled physical-key handlers, with matching button labels. The checks also
cover Cyrillic key values while using physical KeyE/KeyQ codes, and retain the
existing touch-dodge check. Both relevant action tests pass; bindings were not
changed.

## Duplicate chord and pointer cleanup (2026-12-04)

All 23 Node checks pass. A separately captured, isolated 60-second score from
7b8caba covers every chord progression entry: all 4,350 audio operations match
in source and production-compiled code. Pointer X arithmetic is unchanged;
unused Y calculation and its height constant are removed. The maintained ZIP
is 13,714 bytes, 402 over the goal. These changes do not lower numeric precision.

The fresh built-in-browser check again passed 105 source/compiled layout cases
and 48 warmed native frames with zero differences, including the repeated-source
control. In the actual packed game, keyboard E opened skills, Escape returned,
screen-button selection launched Fencing Fury, restart restored hero actions,
keyboard F launched an attack and the sound button toggled off/on. The game's
captured warning/error log was empty. One attempt to focus body for a key press
timed out; input succeeded after targeting the visible action button.

The separate native audio/layout page passed all 75 combinations and its
42-second Web Audio render: maximum sample difference was 3.7253e-8 and RMS
difference 7.7245e-10 against the old reference. A repeated old-reference render
varied by 2.9802e-8 maximum / 7.9762e-10 RMS, below the existing thresholds.
This validates synthesis numerically, not physical-speaker listening quality.
The check page also logged a MutationObserver observe error without a URL;
no project source uses MutationObserver, and the check's pass results completed.
Physical-phone touch behavior was not measured; simulated touch handlers pass
the Node command checks and browser layouts meet their touch-size assertions.

## Full-feature 13 KiB milestone (2026-12-04)

The complete standalone archive is 13,312 bytes. Two strict builds produced
ZIP SHA-256 55ad52d4005be5f3aae41b3b58d8458fb298273602d514bee8be98a64bf1f8d1.
All 26 Node checks passed. The build verified the full decoded JavaScript AST
and byte-for-byte ZIP extraction. The reviewed download contains only index.html
and has no sensitive-data findings. Source, original archives and frozen compact
snapshot are unchanged by this final packaging step.

Opened the actual final packed HTML in the built-in browser. Keyboard E opened
skills; Escape from a visible button returned; screen buttons opened the menu
and launched Fencing Fury. The boss fell to 329/360 HP and enemy attacks advanced
the battle. Potion, Tab pass, restart, keyboard F attack and music off/on worked.
The actual game's captured warning/error log was empty. Focusing body for Escape
again timed out in the automation; targeting the visible Back button succeeded.

The fresh native comparison passed all 105 source/compiled layouts and all 48
warmed complete frames with zero differences; its repeated-source control also
matched. The native audio/layout page passed all 75 combinations, including
375x812 and 844x390 embedded frames. A requested top-level viewport override did
not change the observed game viewport (956x966), so only the embedded-frame checks
prove the specified small layouts. The temporary override was reset.

The fresh 42-second Web Audio comparison had maximum sample difference
2.9802322387695312e-8 and RMS difference 8.057608391994449e-10. The repeated old
reference varied by 3.725290298461914e-8 maximum / 7.953442814976092e-10 RMS.
Both are below the existing thresholds; the 60-second event schedule remains
exact in Node. Physical-phone memory, touch hardware and speaker listening were
not measured. Simulated touch events, real browser pointer buttons, native
layouts and synthesized samples were checked. Prediction/count tables during
unpacking are approximately 120 MB. There was no push, upload or deployment.

## Main integration for Pages (2026-12-04)

The user subsequently authorized merging the completed branch into main and
pushing it to update GitHub Pages, including the website download button. Merge
fc06369 integrates source checkpoint 484c87b without conflicts. All 26 Node
checks pass on merged main. Site preparation produces only index.html,
compact/index.html and downloads/expedition33-full.zip; the ZIP remains 13,312
bytes with the SHA-256 recorded above. The down-arrow link sits left of music
and points to that standalone archive. The compact snapshot and original
archives are retained. Outgoing history and embedded archives are reviewed
separately before the authorized push.
