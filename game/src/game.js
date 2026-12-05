// The rules of Shiftword, as pure state: no DOM here, so the same code
// drives the game a person plays and the scenes the screenshots stage.
import { WORD_LENGTH, isGuess, pickWord, shiftWord } from './words.js';

export const MAX_GUESSES = 7;

/** Start a fresh round. `seed` fixes the hidden word; leave it out for a random one. */
export function createGame(seed = Math.floor(Math.random() * 4294967296)) {
  return {
    seed,
    base: pickWord(seed),
    shift: 0,
    guesses: [], // { word, feedback: ['correct'|'present'|'absent'] x5, atShift }
    status: 'playing', // 'playing' | 'won' | 'lost'
    message: '',
  };
}

/** The word as it stands right now, after every shift so far. */
export function currentTarget(game) {
  return shiftWord(game.base, game.shift);
}

/**
 * Score a guess against a target, Wordle-style: a green tile claims its
 * letter first, then amber claims a letter still unused in the target.
 */
export function scoreGuess(guess, target) {
  const marks = Array(WORD_LENGTH).fill('absent');
  const left = [];
  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (guess[i] === target[i]) marks[i] = 'correct';
    else left.push(target[i]);
  }
  for (let i = 0; i < WORD_LENGTH; i += 1) {
    if (marks[i] !== 'correct') {
      const at = left.indexOf(guess[i]);
      if (at !== -1) {
        marks[i] = 'present';
        left.splice(at, 1);
      }
    }
  }
  return marks;
}

/**
 * Play one guess. The guess is judged against the word as it is now; then,
 * unless the round just ended, the word shifts one step forward and the next
 * guess chases a new word. Returns { ok, error } and mutates the game.
 */
export function submitGuess(game, word) {
  if (game.status !== 'playing') return { ok: false, error: 'The round is over.' };
  if (!isGuess(word)) return { ok: false, error: 'Type five letters, A to Z.' };
  const target = currentTarget(game);
  const feedback = scoreGuess(word, target);
  const atShift = game.shift;
  game.guesses.push({ word, feedback, atShift });
  if (word === target) {
    game.status = 'won';
    game.message = `You caught it! ${word} was the word at shift +${atShift}.`;
    return { ok: true, won: true };
  }
  if (game.guesses.length >= MAX_GUESSES) {
    game.status = 'lost';
    game.message = `Out of guesses. The word started as ${game.base} and ran away to ${currentTarget(game)}.`;
    return { ok: true, lost: true };
  }
  game.shift += 1;
  const correct = feedback.filter((m) => m === 'correct').length;
  const present = feedback.filter((m) => m === 'present').length;
  game.message = `${word}: ${correct} in the right spot, ${present} in the word. The word shifted +1 — it is now at shift +${game.shift}.`;
  return { ok: true, shifted: true };
}

/** Points for a win: 700 on the first guess, 100 less for each guess after. */
export function roundScore(game) {
  if (game.status !== 'won') return 0;
  return (MAX_GUESSES + 1 - game.guesses.length) * 100;
}

/** The best letter colour seen for each key, from the latest guess only. */
export function latestKeyMarks(game) {
  const marks = {};
  const last = game.guesses[game.guesses.length - 1];
  if (!last) return marks;
  for (let i = 0; i < WORD_LENGTH; i += 1) {
    const letter = last.word[i];
    const rank = { absent: 0, present: 1, correct: 2 };
    if (!marks[letter] || rank[last.feedback[i]] > rank[marks[letter]]) marks[letter] = last.feedback[i];
  }
  return marks;
}
