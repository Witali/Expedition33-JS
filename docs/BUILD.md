# Detailed game and historical compact build

The detailed version is the active game and the subject of the full-feature
13 KiB ZIP goal. Open detailed/index.html for the full scenery and audio engine.
At the user's request on 2026-12-03, compact/index.html is retained for history
and is no longer developed or automatically regenerated. Neither HTML needs a
server or runtime dependency for gameplay after loading. The recovered ZIPs
under original-archives/ are unchanged.

## Historical compact snapshot

The size target is **13,312 bytes for the complete ZIP**, with index.html at its
root, including all JavaScript, CSS and runtime assets. Raw HTML size is a
separate measurement.

Frozen source: commit ec42e03, compact/index.html, 16,931 bytes, HTML SHA-256
99851a3767369f8813000f3bbedf65476bafedd8e1ba2349c64100d1bbb1a45c .
Last maintained measurements on 2026-12-03 with Node 22.22.3 and 7-Zip:

| Artifact | Bytes |
| --- | ---: |
| Generated compact HTML | 16,931 |
| Generated contest ZIP | 13,001 |
| Remaining ZIP budget | 311 |
| Same build with minification and ZIP only | 15,266 |
| Original recovered compact ZIP | 13,105 |

Generated ZIP SHA-256:
8cbf5c8353d04b6026618e724a91bb4c384531ff59f5e10bc4879e69867ba122

## Historical compact reproduction only

Do not run the compact builder during active detailed-version development.
For historical reproduction from the recorded snapshot, install Node.js and
7-Zip and run:

    npm ci
    npm run build:compact

The build uses pinned development dependencies from package-lock.json. On
Windows it looks for C:/Program Files/7-Zip/7z.exe; on other platforms it uses
7z from PATH. Set SEVENZIP to override the executable location.

Outputs: compact/index.html, dist/expedition33-13k.zip and
dist/build-report.json. The dist directory and node_modules are ignored by Git.
The build checks JavaScript syntax, decodes the packed program in isolation and
compares its parsed structure, verifies the ZIP extraction byte for byte, and
rejects archives over the budget before replacing the existing compact HTML.
ZIP timestamps are fixed, and scripts/roadroller-options.json pins the packing
parameters. The optional --optimize flag searches for new parameters; copy an
improved report's parameters into that JSON only after checking the actual ZIP
size and gameplay again.

## Historical source ownership and compact policy

Detailed/index.html owns the character geometry, faces, battle rules, control
hints, fan menu, status panels and end screens. The build reuses those parts
instead of maintaining another hand-edited game. This describes how the frozen
snapshot was generated. Ongoing edits and builds target detailed only; preserve
compact/index.html unchanged unless the user explicitly resumes that variant.

The recovered compact background and sound functions are kept in
scripts/compact-scene.js and scripts/compact-audio.js. Both variants now reuse
the detailed HTML's command interface and stylesheet, consolidated by
scripts/styles.mjs; the unused separate compact stylesheet was removed.
As in the recovered compact variant, scenery is simpler and the sound engine
uses fewer synthesis layers. The music score remains shared. External soundtrack
loading was subsequently removed from the detailed variant at the user's request;
the compact builder no longer needs a separate removal pass for that feature.

Further savings come from Terser minification, explicit internal-record field
renaming, a four-bit-per-channel compact color palette, Roadroller packing and
ZIP compression. Character geometry and battle mechanics are retained. Palette
quantization slightly changes colors and alpha values; the detailed renderer
keeps its original color precision. Packed startup uses JavaScript eval and
needs approximately 150 MB for the decoder; this is a size optimization, not a
claim of lower startup memory. Compatibility and audible sound quality were
not tested on physical mobile devices.

See BROWSER_CHECK.md for observed gameplay results and remaining test limits.

## Full-feature compression work

The separate full build preserves the detailed scenery, exact geometry and
palette, all current synthesis layers and responsive
controls. Its standalone ZIP now meets the **13,312-byte limit**. The website
workflow stages the detailed page, historical compact page and reviewed ZIP.

Historical comparisons were measured on 2026-12-02 with the pinned build
dependencies, Java 25, 7-Zip and ECT 0.9.5; current rows are from 2026-12-04:

| Full detailed build | Complete ZIP bytes |
| --- | ---: |
| Readable HTML with comments, 7-Zip | 23,635 |
| Same source with JS/HTML comments removed, 7-Zip | 22,299 |
| Minification and 7-Zip | 19,499 |
| Earlier Roadroller packing, 7-Zip | 16,375 |
| 2026-12-02 full checkpoint, 7-Zip | 15,613 |
| 2026-12-02 full checkpoint, ECT | 15,391 |
| Current full build, 7-Zip | 13,489 |
| Current full build, ECT | 13,312 |
| Remaining ZIP budget | 0 |

Only index.html is stored in these ZIPs. Documentation, tests, original archives,
build dependencies and development source files are excluded. The source keeps
its comments; the generated runtime removes ordinary comments during compilation.

Install Java 25 or newer and run:

    npm ci
    npm test

The repository npm configuration skips install scripts and unused optional
native dependencies. The full build uses Closure Compiler, Terser and the
Roadroller fork pinned to commit
85f46f296b122648d997a7c015306164153916d0 from
https://github.com/burntcustard/roadroller . All are build-time dependencies.
The unpacked game needs no network access or external runtime assets.

To apply ECT, install it from its official release, put its executable on PATH
or set ECT to its executable path, then run:

    npm run build:full -- --ect

Outputs are dist/full/index.html, dist/expedition33-full.zip and
dist/full-build-report.json. The report includes all packing options, including
SSE, precision and the memory budget, and records the complete ZIP hash. Without
--measure, an oversized result exits with an error. --optimize searches packing
parameters; adopt changes only after comparing the complete ZIP and verifying
behavior. Existing published files are never overwritten by this command.

## Website ZIP download

The website-only download link sits immediately left of the music toggle.
To update its reviewed artifact and provenance record locally, run:

    npm run build:full -- --ect --download
    npm run build:site

The first command also writes downloads/expedition33-full.zip and
downloads/build.json. The manifest binds the ZIP to the detailed source and
standalone HTML through SHA-256. The website preparation command checks that
source, ZIP size and ZIP hash match before staging the two HTML pages and ZIP
under ignored _site/. The Pages workflow uses that same preparation command.
These commands do not upload or publish anything.

The download control is excluded from the standalone game's body. It is a
website transport control; the downloaded archive contains only index.html and
does not recursively embed or require another ZIP. Its gameplay is self-contained
and opens locally. On the website the ZIP is a companion static download.
The current archive is exactly 13,312 bytes and meets the full-size goal with
zero bytes to spare. Compact stays frozen. These preparation commands do not
publish; the main-branch Pages workflow publishes the reviewed source/ZIP pair.

## Preserved rendering and synthesis

The source refactor shares audio graph wiring, impact envelopes and allied
attack/dodge progress. Full-only compilation drops a private instrument branch
only after proving no game call can select it; the separately scheduled bowed
layer and its periodic wave remain intact. CSS processing removes overwritten
declarations and consolidates rules before minification. No coordinate rounding,
palette quantization or audio-quality reduction is applied to the full build.

Exact Canvas-operation and audio-event baselines cover all three heroes' skill
menus, both sword animations and synthesized music/effects. Additional checks
compare reachable operations after full-only pruning and Closure/Terser
compilation, plus the existing enemy-target regressions. The historical baseline
is retained without refreshing its hashes. Decoder structure and ZIP extraction
are independently checked by the build. These checks do not establish audible
quality on physical devices.

## Compression findings

Final ZIP size is the deciding measurement. Most scenery detail, particles and
the sound noise buffer are already generated procedurally rather than stored as
random data files. The 2026-12-02 JavaScript contained 147 polyline/polygon coordinate lists
with 1,302 coordinates, and 366 distinct hex color literals, 345 used once.

Lossless experiments with per-axis coordinate differences, printable variable
length integers, cross-shape prediction, exact RGB channel differences, palette
tables, SVG paths and drawing operation streams made the measured ZIP larger.
They were excluded from the maintained build. This does not establish that every
possible representation is worse, but shorter source text alone was insufficient.

For that earlier minified full JavaScript, the tested LZ4 frame was 29,852 bytes and
the smallest tested LZMA stream was 18,400 bytes, before decoder and HTML costs.
Neither replaced Roadroller. See the primary format implementations at
https://github.com/lz4/lz4 and https://github.com/LZMA-JS/LZMA-JS .

## Full-feature ZIP milestone (2026-12-04)

The complete full build now measures **13,312 ZIP bytes** with ECT, down from
15,391. It meets the 13,312-byte goal exactly, with no remaining size budget.
Its 7-Zip-only size is 13,489 bytes; packed HTML is 17,763 bytes, compiled
JavaScript 41,749 bytes and consolidated CSS 3,646 bytes before symbol packing.
Full ZIP SHA-256:
55ad52d4005be5f3aae41b3b58d8458fb298273602d514bee8be98a64bf1f8d1

Two strict builds (without --measure) produced that identical hash. Build-time
dependencies remain pinned; the measurements use Node 22.22.3, Java 25, 7-Zip
26 and ECT 0.9.5. Omitting ECT currently exceeds the size limit. The archive has
only index.html, containing all runtime JavaScript/CSS and generated assets.

One set of native HTML buttons owns all battle commands. Desktop commands fan
out beside the acting hero, skill rows remain parallel, and the same controls
become a large grid or side rails on narrow screens. Removed the duplicate
Canvas cards, hit-region list, menu-only clock and accumulated layout overrides.
Keyboard actions, touch/pointer commands, pass, skill back, QTE, defense,
potions and both restart outcomes remain available. Keyboard binding arrays
keep Tab as a string so advanced compilation cannot rename its lookup key.

The user separately requested corrected head/neck layering and costume joins.
These are focused visual changes, not compression approximations: allied heads retain
their original positions, necks overlap behind the jaws, both men's beards sit
in front of hair, and sleeve roots sit behind the jacket fronts. The subsequent
reference-guided face/hair corrections are recorded in CHARACTER_CHECK.md. No palette
quantization, coordinate rounding, scenery deletion or synthesis reduction was
introduced in the full build. The original ZIPs remain unchanged.

The formal acceptance target remains the entire standalone ZIP at or below
13,312 bytes, with all established actions, scene/model detail, full synthesis,
keyboard/touch input validated. External soundtrack selection was explicitly
removed from the acceptance scope by the user on 2026-12-03. The current
milestone meets that size criterion. The user subsequently authorized merging
it into main and updating GitHub Pages on 2026-12-04.

The user resumed the size goal and requested removal of external soundtrack
loading. The file input, button, object-URL lifecycle, HTMLAudioElement playback
and scheduler handoff are removed; the procedural score and battle effects are
retained. This is the only newly authorized feature removal. Experimental
packing parameters remain excluded until measured and verified.

The accepted packing parameters were measured on complete 7-Zip archives and
the best candidates compared after ECT. They save another 119 bytes without
changing the compiler output. The decoder restores the same JavaScript AST;
packed-browser Tab pass and restart were checked. The packer's precision of 14
is entropy-coder arithmetic precision, independent of image or audio precision.

Responsive styles now scope desktop card positioning to landscape viewports
above 500 pixels, instead of applying it everywhere and undoing it twice with
important declarations. Nested legacy media syntax preserves the exact
fractional-height boundary and works with the pinned CSS minifier. Removed the
always-hidden tagline and the initial button labels that updateControls
replaces before the first frame. Runtime JavaScript is unchanged by this step.

Run npm run check:styles to generate dist/checks.html with a 105-case native
browser comparison against commit 86c2336. It checks actual consolidated CSS,
visible element bounds, fonts, colors, gradients, padding and borders at seven
viewports, including both sides of the 500-pixel breakpoint. Like check:browser,
it requires the recorded baseline in the local Git history and overwrites the
generated check page, not a game file.

Shared linear-gradient setup and command dispatch now remove repeated Canvas
setup and keyboard action bodies. Redundant trailing arguments use the existing
helper defaults. Removed the unused fifth chord-table column and empty QTE
button-label rows; active chord voices and the hidden-button fallback remain.
Exact rendering/audio traces match before and after compilation. No geometric
or color approximation is involved. These changes save 61 full-ZIP bytes and
56 compact-ZIP bytes relative to the preceding stylesheet checkpoint.

Further local experiments with native-call aliases, Path2D contours, arithmetic
output alphabets, separate integer/coordinate streams, alternative ZIP methods
and HTML/CSS packing arrangements did not improve the maintained artifact.
They remain excluded. The full-size acceptance criterion was still unmet at
that earlier checkpoint.

Cold startup now calls the same restart routine used after a battle. Initial
HP/AP and resettable primitives have one owner; persistent music, pointer
parallax, notice color and guard-cycle state retain their previous lifetimes.
The test/browser hooks replace only initial frame scheduling, leaving production
initialization intact for both current and historical sources. All 19 checks
pass, including cold-start HP/AP assertions and unchanged rendering/audio
fixtures. A local differential compared 864 command-display combinations before
and after this refactor. This saves 14 further full-ZIP bytes; the compact ZIP
grows by 20 bytes and remains within its limit.

Both builders share static-body minification and the standalone HTML wrapper.
They remove comments, inter-tag whitespace, safe attribute quotes and the hint
that updateControls fills before rendering. The wrapper retains an explicit
body for synchronous unpacking, UTF-8, language, title and viewport; only optional
closing body/html tags are omitted. This saves another 31 full-ZIP bytes and
39 compact-ZIP bytes. The native 105-case comparison now includes this processed
body as well as consolidated CSS. String-delimiter experiments were larger and
remain excluded.

Filled rectangles now use one primitive at 16 drawing sites. The source and
compiled Canvas traces remain exact, including gradients, HUD, particles,
notices, QTE, both end screens and a flashing frame. The additional baseline is
recorded from commit 0ce538e without changing previous fixtures. All 20 Node
checks pass; the full ZIP saves 9 bytes and the compact ZIP saves 2 bytes.

Other phase/party helpers offered only 3–6 bytes and were not adopted. Larger
context tables saved 41 bytes while increasing table storage from 84 to 330 MB;
the maintained memory setting is unchanged. Alternate byte alphabets and
29–31-bit ANS state experiments did not improve the maintained ZIP and remain
local experiments.

A subsequent deterministic packing search evaluated 229 parameter candidates
against complete 7-Zip archives and tested the best twelve with ECT. The adopted
candidate saves 8 more bytes after ECT; the best 7-Zip candidate was not the best
ECT candidate. The memory setting, precision and unpacked JavaScript are
unchanged. Two maintained builds produced the same ZIP hash above, and AST and
ZIP-extraction round trips passed. This is still above the full-build limit.

Decorative petals, flowers and floating debris now derive their attributes
directly from their index using the existing seeded formula. Counts (70, 200
and 56), seeds, coordinates, sizes, colors and animation equations are unchanged;
the intermediate object arrays are gone. This saves 71 full-ZIP bytes. The
source/compiled Canvas and audio baselines still pass.

Run npm run check:formulas to compare 48 full native Canvas frames with commit
ec42e03 at four times, three parallax offsets and four hero/attack states. It
also renders the unchanged reference again. The check warms native caches
equally before comparison; cold reference copies differed in their first two
frames. All compared warmed pixel bytes match exactly. Timing is diagnostic
only, not a physical-device frame-rate guarantee. Attributes are recalculated
each frame instead of retained in memory.

The later requested AP layout right-aligns diamonds with each HP bar and moves
them onto the HP-value row. Its narrow baseline adapter restores only that
intentional HUD change for old world/pixel fixtures; the old hashes are retained.
All 21 Node checks pass, including the new alignment bounds check.

A shared formula for Maelle/Lune torso contours preserved drawing but increased
the full ZIP by 48 bytes in isolation, so it remains excluded. Grouped drawing
records, numeric word contexts, coordinate bit planes and case-run preprocessing
also failed to improve the complete ZIP and remain local experiments.

Full-only symbol packing now shortens a fixed list of private phase/action
values, CSS class names and DOM IDs consistently across JavaScript and markup.
It retains platform selectors/enums, public property keys and displayed text.
Readable source and the frozen compact snapshot are unchanged. This saves 106
full-ZIP bytes without adding a runtime interpreter. All 22 Node tests pass,
including the source/compiled command and exact rendering/audio comparisons.
Test adapters expand only private IDs/state names at their host boundary.

Run npm run check:packed for a native comparison of actual compiled markup/CSS
and source: 105 actor/state/viewport layouts and 48 complete Canvas frames,
with a repeated-source control. All layout and warmed pixel differences were
zero. The check disables animation scheduling only in its test hook.

Sixteen local drawing-VM variants used four-bit opcodes, exact numeric operands,
palette references and optional translate/scale/rotate/mirror instructions.
Their best complete ZIP was 14,292 bytes, versus 13,741 without that interpreter.
All checked drawing/audio traces matched, but the ZIP grew even when raw
JavaScript became shorter. Those bytecode variants remain excluded.

The repeated final chord now references the identical first chord. Pointer
parallax computes only its consumed X coordinate, retaining arithmetic order.
Together these save 27 more ZIP bytes. The isolated 60-second verse/chorus
baseline was captured from commit 7b8caba before chord deduplication; all 4,350
audio operations retain its hash in source and production-compiled code. All
23 Node checks pass, and the old rendering/audio baselines are unchanged.

A full tracked-file audit confirms that detailed/index.html is the runtime
input; tests, documentation, original archives and compact history are excluded
from the standalone ZIP. Temporary subsystem-removal probes attribute about
3,301 ZIP bytes to character drawing, 2,347 to battle logic, 1,991 to the
interface, 1,291 to scenery and 1,272 to synthesis. Zeroing color literals or
static point data gives marginal deltas of 1,422 and 1,264 bytes respectively.
These estimates overlap and are not additive or behavior-preserving savings;
none of the removal/zeroing variants is adopted.

Of 492 fractional source literals, only the decoration seed 43758.5453 exceeds
six characters. Rounding it changes generated scenery. Existing short geometry
and audio constants are retained. Seven reversible color predictors and eight
integer/color reconstruction variants were also larger: their best full ZIPs
were 13,769 and 13,894 bytes against 13,714. No precision was reduced.

Fourteen additional exact-coordinate variants kept ordinary numeric arrays:
eight used per-axis deltas and six shifted the local Y origin. Their best ZIPs
were 13,766 and 13,786 bytes respectively, so both remain excluded. Numeric
private-state experiments saved at most eight bytes while adding state/class
conversion rules; that complexity was not adopted. The ZIP at that checkpoint
was 13,714 bytes. These measurements do not rule out other lossless formats.

The accepted structural-context adapter in scripts/context-packer.mjs adds six
sparse histories that classify ASCII digits, uppercase and lowercase letters
when predicting the next byte. It never replaces the actual input bytes. Raw
history models and the original rolling-word model remain available. A selector's
bit 16 tags classified history; its low 16 bits retain the ordinary history mask.
The six masks are 3, 7, 13, 31, 127 and 511. Encoder and generated decoder apply
the same mapping, and the entire decoded JavaScript AST matches the input.

The adapter verifies the pinned Roadroller-bc source hash and requires exact
patch markers. It loads an adapted module in memory, resolving the dependency's
local support modules without modifying node_modules or fetching anything.
The build recipe retains the 150 MB memory cap and entropy precision 14; its
prediction/count tables are approximately 120 MB instead of the preceding 84 MB.
Tables are used during unpacking, not for subsequent game rendering. This is a
startup memory tradeoff, not a numeric-precision or visual/audio reduction.

Measured candidates included digit-length/bucket prediction, three character
class mappings, history sets and encoder parameter combinations. The selected
model maximum count is 5 and reciprocal base count 20. These settings plus the
six classified histories save the remaining 402 ZIP bytes. The detailed source,
compiled program, CSS, controls and sounds are unchanged by this final step.
All 26 Node checks pass, including byte/UTF-8/JavaScript round trips, scope and
invalid-selector guards. Native game, frame/layout and audio results are in
BROWSER_CHECK.md. No experimental geometry or color representation is included.

Run npm run check:browser to generate dist/checks.html for a local browser
server. The check requires the recorded a826e16 baseline commit in the local
Git history. It exercises 75 actor/state/viewport combinations and compares
42-second OfflineAudioContext renders with the baseline, including a repeat
baseline render to measure native floating-point variation. Sample differences
must remain below 1e-6 and RMS differences below 1e-8; source audio event traces
remain exact. No output audio or player-selected files are committed.
