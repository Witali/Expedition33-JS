# Compact 13 KiB build

The project has two self-contained HTML variants. Open detailed/index.html for
the full scenery and audio engine, or compact/index.html for the generated
contest build. Neither HTML needs a server or runtime dependency after loading.
The original recovered ZIPs under original-archives/ are unchanged.

## Budget and outputs

The size target is **13,312 bytes for the complete ZIP**, with index.html at its
root, including all JavaScript, CSS and runtime assets. Raw HTML size is a
separate measurement.

Verified on 2026-12-02 with Node 22.22.3 and 7-Zip:

| Artifact | Bytes |
| --- | ---: |
| Generated compact HTML | 16,976 |
| Generated contest ZIP | 13,040 |
| Remaining ZIP budget | 272 |
| Same build with minification and ZIP only | 15,421 |
| Original recovered compact ZIP | 13,105 |

Generated ZIP SHA-256:
b752ff5c0702ee663767aa6e4e90669f0b40e6e373255b83cb2788deb22c0caa

## Rebuild

Install Node.js and 7-Zip. From the repository root:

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

## Shared source and compact policy

Detailed/index.html owns the character geometry, faces, battle rules, control
hints, fan menu, status panels and end screens. The build reuses those parts
instead of maintaining another hand-edited game. Edit that source and rebuild;
do not edit generated compact/index.html directly.

The recovered compact background and sound functions are kept in
scripts/compact-scene.js and scripts/compact-audio.js; compact styles are in
scripts/compact.css. As in the recovered compact variant, scenery is simpler,
the sound engine uses fewer synthesis layers, and local soundtrack-file loading
is available only in the detailed variant. The music score remains shared.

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
palette, all current synthesis layers, local soundtrack loading and responsive
controls. It is still **over the 13,312-byte limit** and does not replace either
published HTML variant.

Measured on 2026-12-02 with the pinned build dependencies, Java 25, 7-Zip and
ECT 0.9.5:

| Full detailed build | Complete ZIP bytes |
| --- | ---: |
| Readable HTML with comments, 7-Zip | 23,635 |
| Same source with JS/HTML comments removed, 7-Zip | 22,299 |
| Minification and 7-Zip | 19,499 |
| Earlier Roadroller packing, 7-Zip | 16,375 |
| Current full build, 7-Zip | 15,613 |
| Current full build, ECT Deflate recompression | 15,391 |
| Remaining reduction needed after ECT | 2,079 |

Only index.html is stored in these ZIPs. Documentation, tests, original archives,
build dependencies and development source files are excluded. The source keeps
its comments; the generated runtime removes ordinary comments during compilation.

Install Java 25 or newer and run:

    npm ci
    npm test
    npm run build:full -- --measure

The repository npm configuration skips install scripts and unused optional
native dependencies. The full build uses Closure Compiler, Terser and the
Roadroller fork pinned to commit
85f46f296b122648d997a7c015306164153916d0 from
https://github.com/burntcustard/roadroller . All are build-time dependencies.
The unpacked game needs no network access or external runtime assets.

To apply ECT, install it from its official release, put its executable on PATH
or set ECT to its executable path, then run:

    npm run build:full -- --measure --ect

Outputs are dist/full/index.html, dist/expedition33-full.zip and
dist/full-build-report.json. The report includes all packing options, including
SSE, precision and the memory budget, and records the complete ZIP hash. Without
--measure, an oversized result exits with an error. --optimize searches packing
parameters; adopt changes only after comparing the complete ZIP and verifying
behavior. Existing published files are never overwritten by this command.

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
random data files. The JavaScript contains 147 polyline/polygon coordinate lists
with 1,302 coordinates, and 366 distinct hex color literals, 345 used once.

Lossless experiments with per-axis coordinate differences, printable variable
length integers, cross-shape prediction, exact RGB channel differences, palette
tables, SVG paths and drawing operation streams made the measured ZIP larger.
They were excluded from the maintained build. This does not establish that every
possible representation is worse, but shorter source text alone was insufficient.

For the same minified full JavaScript, the tested LZ4 frame was 29,852 bytes and
the smallest tested LZMA stream was 18,400 bytes, before decoder and HTML costs.
Neither replaced Roadroller. See the primary format implementations at
https://github.com/lz4/lz4 and https://github.com/LZMA-JS/LZMA-JS .
