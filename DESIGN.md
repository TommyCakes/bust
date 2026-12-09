# Design: Bust v0.1, casino in limbo

Scene: played on a Steam Deck or phone in a dim room at night, so the world is dark.

World: a decaying casino floor at the end of everything. Dead slot machines recede into fog, art-deco brass arches, a flickering chandelier, patterned carpet. Enemies are marionettes: strings run from a brass control bar into the dark above. The House is the eyes watching from that dark, more and closer each floor. Dread drops a string toward the hero; at full dread The House plays your hand for you.

Colour strategy: Committed. Indigo-black void owns the field; leaf gold is brass (frames, signage, controls); rose is threat (enemy, dread, bust); cream is cards and readable text. Deeper floors multiply toward bruise-red.

Type: Pixelify Sans for words, Silkscreen bold for every number. Four steps.

Materials: brass-framed lacquer panels with chamfered deco corners; marquee board with chasing bulbs for enemy intent; felt table; pixel bevels on controls (inset highlight and shade, soft drop shadow, no hard offset blocks).

Signature interaction: the card draw (fly from the deck, flip mid-air, land with a value-coloured glow) and the strings: puppets jerk on attack and collapse when their strings snap.

## Polish pass (critique 2026-12-09)
- Payout is a slot-reel counter on a brass marquee (chips × mult = payout), never coloured boxes. Sequence: reels land, tally lifts away, then the WIN stamp; the intent marquee stays hidden until the stamp clears.
- Under the player total: "vs N · ahead/behind by X" (gold ahead, rose behind) and "Soft N" labels. Rose is reserved for threat.
- Puppet takeover owns the marquee ("The House has your strings"), relabels the controls and ends with a "Strings loosen" beat.
- Overlays are places: the Cashier's Cage (puppet cashier behind brass bars, a counter of 3 cards plus joker, services in a drawer) and the Fortune Machine (brass cabinet; cards eject from the slot). Choice cards use brass borders, not velvet purple.
- Input: Esc closes overlays, 1–9 picks choices, R opens House rules, Gamepad API (A hit, B stand, X blood bet, Y/Start next, LB rules, RB discard; D-pad and A in menus).

## Round 5 (critique 3 follow-up, 29/40)
- Log lives inside the frame as a thin line on the felt rail (above the player plaque); the stage keeps full 16:10 size.
- Enemy rule: tag on the hanging plate ("Rule · X"); full panel drops centred under the dealer tray on hover/tap/I, auto-shows at fight start and on boss rule change; each rule on its own line.
- Overlays show the dimmed room behind a vignette and hide the HUD; BUSTED is rose.
- Chrome buttons (Menu, Sound, Dev, Deck, Rules) are brass-framed lacquer.
- Tap anywhere / Space / A skips the payout, takeover and dealer draws; Fortune Machine has "Walk past".
- Plaque reads "Win pays N (chips × mult)". Gauge has marks at 35/55/75.
