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
| Generated compact HTML | 17,043 |
| Generated contest ZIP | 13,087 |
| Remaining ZIP budget | 225 |
| Same build with minification and ZIP only | 15,451 |
| Original recovered compact ZIP | 13,105 |

Generated ZIP SHA-256:
1aaef9253adaa7724f15903cc9e14a481774bc9dab2607fc4bad023157479789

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
