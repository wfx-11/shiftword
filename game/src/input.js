// Keyboard and mouse, both feeding the same actions: a letter, a delete,
// an Enter, or a confirm (start / play again). No action is read twice.
export const ACTION_LETTER = 'letter';
export const ACTION_DELETE = 'delete';
export const ACTION_ENTER = 'enter';
export const ACTION_CONFIRM = 'confirm';

/**
 * Listen for physical keys and taps on the on-screen keyboard, and call
 * `onAction(action, value)` for each. Returns a function that stops listening.
 */
export function createInput(onAction) {
  function fromKey(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^[a-zA-Z]$/.test(event.key)) return [ACTION_LETTER, event.key.toUpperCase()];
    if (event.key === 'Backspace') return [ACTION_DELETE];
    if (event.key === 'Enter' || event.key === ' ') return [ACTION_ENTER];
    return null;
  }

  function onKeyDown(event) {
    const action = fromKey(event);
    if (!action) return;
    event.preventDefault();
    onAction(action[0], action[1]);
  }

  function onClick(event) {
    const key = event.target.closest('[data-key]');
    if (key) {
      if (key.dataset.key === 'ENTER') onAction(ACTION_ENTER);
      else if (key.dataset.key === 'BACKSPACE') onAction(ACTION_DELETE);
      else onAction(ACTION_LETTER, key.dataset.key);
      return;
    }
    const button = event.target.closest('[data-action]');
    if (button) onAction(ACTION_CONFIRM, button.dataset.action);
  }

  document.addEventListener('keydown', onKeyDown);
  // One delegated click listener for the whole page: it catches the
  // on-screen keys and the panel buttons alike, and never double-fires.
  document.addEventListener('click', onClick);

  return () => {
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('click', onClick);
  };
}
