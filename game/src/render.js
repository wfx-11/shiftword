// Everything the player sees: the board, the shift meter, the keys and the
// title and end panels. It only reads state and paints the DOM.
import { MAX_GUESSES, currentTarget, latestKeyMarks, roundScore } from './game.js';
import { WORD_LENGTH, shiftMap } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

const KEYS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** The shift meter: which shift the word is at, and what A-Z reads as now. */
function drawShiftMeter(box, shift) {
  box.replaceChildren();
  const label = el('div', 'shift-label', `SHIFT +${shift}`);
  box.append(label);
  const pips = el('div', 'shift-pips');
  for (let i = 0; i < MAX_GUESSES; i += 1) {
    const pip = el('span', 'pip' + (i <= shift ? ' on' : ''));
    pips.append(pip);
  }
  box.append(pips);
  const mapped = shiftMap(shift);
  const strip = el('div', 'shift-strip');
  for (let i = 0; i < 26; i += 1) {
    const cell = el('span', 'shift-cell');
    cell.append(el('b', '', ALPHABET[i]), el('i', '', mapped[i]));
    strip.append(cell);
  }
  box.append(strip);
  box.append(el('div', 'shift-note', `Every letter has moved +${shift} — A reads as ${mapped[0]} now.`));
}

/** The board: one row per guess, coloured by the feedback it earned. */
function drawBoard(board, game, draft) {
  board.replaceChildren();
  for (let r = 0; r < MAX_GUESSES; r += 1) {
    const row = el('div', 'row');
    const past = game.guesses[r];
    for (let c = 0; c < WORD_LENGTH; c += 1) {
      const tile = el('div', 'tile');
      if (past) {
        tile.textContent = past.word[c];
        tile.classList.add(past.feedback[c]);
      } else if (r === game.guesses.length && draft[c]) {
        tile.textContent = draft[c];
        tile.classList.add('draft');
      }
      row.append(tile);
    }
    if (past) row.append(el('span', 'row-tag', `shift +${past.atShift}`));
    board.append(row);
  }
}

/** The on-screen keyboard, glowing with the latest guess's colours. */
function drawKeyboard(keys, game) {
  keys.replaceChildren();
  const marks = latestKeyMarks(game);
  KEYS.forEach((rowLetters, rowIndex) => {
    const row = el('div', 'key-row');
    if (rowIndex === 2) row.append(keyButton('ENTER', 'key wide', 'Enter'));
    for (const letter of rowLetters) {
      row.append(keyButton(letter, `key${marks[letter] ? ` ${marks[letter]}` : ''}`, letter));
    }
    if (rowIndex === 2) row.append(keyButton('BACKSPACE', 'key wide', '⌫'));
    keys.append(row);
  });
}

function keyButton(value, cls, label) {
  const button = el('button', cls, label);
  button.type = 'button';
  button.dataset.key = value;
  return button;
}

/** The title panel: the rules, the controls and the twist, all on one screen. */
function titlePanel(best) {
  const panel = el('div', 'panel');
  panel.append(el('h2', '', 'HOW TO PLAY'));
  panel.append(el('p', 'lede', 'The secret word is a 5-letter word — but it will not sit still.'));
  const rules = el('ol', 'rules');
  const items = [
    'Type a 5-letter guess and press Enter. Any five letters count.',
    'Green means the letter is right and in the right spot. Amber means it is in the word, in the wrong spot. Grey means it is not in the word.',
    'THE TWIST: after every guess the word SHIFTS — every letter moves one step forward in the alphabet (A→B, B→C … Z→A). The word you chase is never the word you started with.',
    'Example: if the word is CRANE, after one guess it is DSBOF. To catch it then, you must type DSBOF.',
    'Guess the word AS IT IS NOW. You have 7 guesses. The shift meter above the board always shows where the word stands.',
  ];
  for (const text of items) rules.append(el('li', '', text));
  panel.append(rules);
  panel.append(el('p', 'controls', 'Controls: type letters, Enter to guess, Backspace to delete — or tap the keys below.'));
  if (best > 0) panel.append(el('p', 'best-line', `Your best score: ${best}`));
  const play = el('button', 'big-button', 'PLAY — CATCH THE WORD');
  play.type = 'button';
  play.dataset.action = 'play';
  panel.append(play);
  return panel;
}

/** The end panel: what happened, what the word was, and the score. */
function overPanel(game, best) {
  const panel = el('div', 'panel');
  const won = game.status === 'won';
  panel.append(el('h2', '', won ? 'CAUGHT IT!' : 'IT GOT AWAY'));
  panel.append(el('p', 'lede', won
    ? `You caught ${game.guesses[game.guesses.length - 1].word} at shift +${game.guesses[game.guesses.length - 1].atShift}, in ${game.guesses.length} guess${game.guesses.length === 1 ? '' : 'es'}.`
    : `The word started as ${game.base} and ran away to ${currentTarget(game)} after ${game.guesses.length} guesses.`));
  const score = roundScore(game);
  panel.append(el('p', 'score-line', won ? `Score: ${score}  ·  Best: ${Math.max(score, best)}` : `Score: 0  ·  Best: ${best}`));
  const again = el('button', 'big-button', 'PLAY AGAIN');
  again.type = 'button';
  again.dataset.action = 'again';
  panel.append(again);
  return panel;
}

/**
 * Paint the whole page from the game and the view state ({ screen, draft, best }).
 * `ui` holds the element handles main.js wired up once.
 */
export function render(game, view, ui) {
  drawShiftMeter(ui.shiftbar, game.shift);
  drawBoard(ui.board, game, view.draft);
  drawKeyboard(ui.keyboard, game);
  ui.message.textContent = game.message || (game.status === 'playing'
    ? `Guess ${game.guesses.length + 1} of ${MAX_GUESSES} — the word is at shift +${game.shift}.`
    : '');
  ui.best.textContent = view.best > 0 ? `Best ${view.best}` : '';
  ui.overlay.hidden = view.screen !== SCREEN_TITLE && view.screen !== SCREEN_OVER;
  if (view.screen === SCREEN_TITLE) {
    ui.overlay.replaceChildren(titlePanel(view.best));
  } else if (view.screen === SCREEN_OVER) {
    ui.overlay.replaceChildren(overPanel(game, view.best));
  } else {
    ui.overlay.replaceChildren();
  }
  ui.status.textContent = game.message;
}
