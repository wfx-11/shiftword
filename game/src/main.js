// Boot and the one loop: input becomes actions, actions change the game, the
// renderer paints what is there. The game moves between three screens:
// title (the rules), play, and over.
//
// ?seed=N fixes the hidden word. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { WORD_LENGTH } from './words.js';
import { createGame, roundScore, submitGuess } from './game.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, render } from './render.js';
import { ACTION_CONFIRM, ACTION_DELETE, ACTION_ENTER, ACTION_LETTER, createInput } from './input.js';
import { stageShot } from './shots.js';

const BEST_KEY = 'shiftword-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
// A ?seed=N in the URL pins the hidden word for every round of the visit,
// so a test or a screenshot can replay the same round; without it every
// round hides a fresh random word.
const fixedSeed = Number.isInteger(seedParam) ? seedParam : null;
const seed = fixedSeed ?? Math.floor(Math.random() * 4294967296);

const ui = {
  shiftbar: document.getElementById('shiftbar'),
  board: document.getElementById('board'),
  message: document.getElementById('message'),
  keyboard: document.getElementById('keyboard'),
  overlay: document.getElementById('overlay'),
  best: document.getElementById('best'),
  status: document.getElementById('status'),
};

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best then lasts this visit only.
  }
}

function runShot(name) {
  const game = createGame(seed);
  const view = { screen: SCREEN_TITLE, draft: '', best: readBest() };
  const scene = stageShot(name, game);
  view.screen = scene.screen;
  let painted = 0;
  function paint() {
    render(game, view, ui);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let game = createGame(seed);
  const view = { screen: SCREEN_TITLE, draft: '', best: readBest() };

  function paint() {
    render(game, view, ui);
  }

  function startRound() {
    game = createGame(fixedSeed ?? Math.floor(Math.random() * 4294967296));
    view.draft = '';
    view.screen = SCREEN_PLAY;
    paint();
  }

  function endRound() {
    view.screen = SCREEN_OVER;
    const score = roundScore(game);
    if (score > view.best) {
      view.best = score;
      saveBest(score);
    }
    paint();
  }

  function onAction(action, value) {
    if (view.screen === SCREEN_TITLE) {
      if (action === ACTION_CONFIRM || action === ACTION_ENTER) startRound();
      return;
    }
    if (view.screen === SCREEN_OVER) {
      if (action === ACTION_CONFIRM || action === ACTION_ENTER) startRound();
      return;
    }
    if (action === ACTION_LETTER && view.draft.length < WORD_LENGTH) {
      view.draft += value;
      paint();
    } else if (action === ACTION_DELETE) {
      view.draft = view.draft.slice(0, -1);
      paint();
    } else if (action === ACTION_ENTER) {
      if (view.draft.length !== WORD_LENGTH) {
        game.message = 'Five letters first — type a few more.';
        paint();
        return;
      }
      const result = submitGuess(game, view.draft);
      view.draft = '';
      if (!result.ok) {
        game.message = result.error;
        paint();
        return;
      }
      if (game.status !== 'playing') endRound();
      else paint();
    }
  }

  createInput(onAction);
  ui.status.textContent = 'Shiftword. Press Enter or tap PLAY to start.';
  paint();
}

if (shot) runShot(shot);
else runGame();
