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
The glowing number remains. The compact variant and original archives were
not changed.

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

Two existing UI issues remain outside the requested visual fixes:

- The footer advertises Left/Right and 1-4 selection. Right, 4 in the skill
  menu and 1 in the main menu did not perform that advertised action. Down
  changed the selected skill. Source inspection shows Up/Down and Enter for
  skill selection, with 1-3 executing skills directly; Up and Enter were not
  separately exercised.
- End screens retain the preceding action-button labels, such as Boost after
  victory or Parry/Dodge after defeat. Restart still works.

## Sound

The sound toggle changed between enabled and disabled labels and back. No
errors or warnings were reported in the captured browser console during the
check. Source inspection shows synthesized Web Audio music and effects.

The available browser interface does not provide an audio listening or
loopback capture channel. Audible playback, volume, clipping and musical
quality therefore remain unverified. No local soundtrack file was selected
or uploaded.
