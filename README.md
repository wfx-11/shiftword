[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wfx-11/shiftword/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wfx-11/shiftword/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Shiftword — the word that runs away

A small, original word game for the browser. One 5-letter word, seven
guesses — and the twist: after every guess the secret word **shifts** one
letter forward in the alphabet (A→B, B→C … Z→A), so you are always chasing
the word as it is *now*, never the word you started with.

## Play

Serve `game/` from any static server and open `index.html`:

```
python3 -m http.server --directory game 8080
```

Type letters, Enter to guess, Backspace to delete — or tap the on-screen
keys. Green is the right letter in the right spot, amber is in the word in
the wrong spot, grey is not in the word. The shift meter above the board
always shows where the word stands.

## Layout

- `game/index.html` — the page
- `game/style.css` — all of the look
- `game/src/words.js` — the word list and the shift
- `game/src/game.js` — the rules, as pure state
- `game/src/render.js` — everything the player sees
- `game/src/input.js` — keyboard and on-screen keys
- `game/src/shots.js` — the screenshot scenes (?shot=start|play|end)
- `game/src/main.js` — boot and the one loop
- `main.ts` — hands `game/` and `screenshots/` in with a dossier
- `screenshots/` — 1-start.jpg (the rules), 2-play.jpg (a round in
  progress), 3-end.jpg (the end of a round)
