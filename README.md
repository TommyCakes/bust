# Bust v0.1

A pixel-art blackjack roguelite set in a casino in limbo. The House pulls every string; its puppets play you at blackjack, floor by floor.

**Play:** https://tommycakes.github.io/bust/

Built for Steam Deck (16:10) first, phones second. Keys: H hit, S stand, B blood bet, Space next hand, R rules, I pin the enemy's rule, Esc close. Gamepad supported. Backtick opens the dev menu.

## Structure
- `index.html`: the whole game (built from `src/head.html` + `src/game.js`).
- Audio folders: music and sound effects the game loads by relative path.

Rebuild: `cat src/head.html src/game.js > index.html`

## Credits
- Music: LOST by Makoto Hiramatsu (CC BY 4.0); Unsettling Victory by Clement Panchout (CC BY 4.0)
- Sound: Tabletop Games SFX Pack by JDSherbert; Retro Menu Sound Effects by NSFRL (CC0)
- Playing cards: Pixel Playing Cards by Art_Bickles, https://art-bickles.itch.io/playing-cards
- The Gambler: repainted as a skeleton from the "8-Bit Heroes2) Gunner" demo by Sagak Art (Pururu), https://sagak-art-pururu.itch.io/8bitheroes2-gunner (modification allowed by its licence)
- The Card Sharp, the casino puppets and The House's mask: original pixel art drawn in code
- Third-party assets keep their own licences and are not covered by any licence for this repo's code.
