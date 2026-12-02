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
