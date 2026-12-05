// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game with a fixed seed, so the same seed always
// gives the same frame — and every frame is what a short game really looks like.
import { scoreGuess, submitGuess } from './game.js';
import { WORDS, shiftWord } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Guesses a curious player might try early on: legal, but not the catch. */
const PLAY_PROBES = ['ABOUT', 'CRANE', 'LIGHT'];

/**
 * The solver: keep every word that still fits all the feedback seen so far,
 * then type it shifted to where the word stands now. A thinking player wins
 * in a few guesses this way, which is the game working as designed.
 */
function solverGuess(game) {
  const fits = WORDS.filter((word) => game.guesses.every((past) =>
    scoreGuess(past.word, shiftWord(word, past.atShift)).join() === past.feedback.join()));
  return shiftWord(fits[0], game.shift);
}

function playToWin(game) {
  while (game.status === 'playing') submitGuess(game, solverGuess(game));
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start)
 * and return the screen to draw over it.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    for (const probe of PLAY_PROBES) {
      if (game.status !== 'playing') break;
      submitGuess(game, probe);
    }
    return { screen: SCREEN_PLAY };
  }
  if (name === 'end') {
    playToWin(game);
    return { screen: SCREEN_OVER };
  }
  return { screen: SCREEN_TITLE };
}
