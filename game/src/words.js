// The words Shiftword can hide, and the shift the whole game turns on.
// Every word is a common five-letter word, so a player always has a fair
// chance to find it; any five letters still count as a guess.
export const WORD_LENGTH = 5;

export const WORDS = [
  'ABOUT', 'ABOVE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADORE', 'ADULT',
  'AFTER', 'AGAIN', 'AGENT', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT',
  'ALIKE', 'ALIVE', 'ALLOW', 'ALONE', 'ALONG', 'ALOUD', 'ALPHA', 'ALTAR',
  'AMBER', 'AMEND', 'ANGEL', 'ANGER', 'ANGLE', 'ANGRY', 'ANKLE', 'APART',
  'APPLE', 'APPLY', 'APRON', 'ARENA', 'ARGUE', 'ARISE', 'ARMOR', 'AROSE',
  'ARROW', 'ASIDE', 'ASSET', 'ATLAS', 'AUDIO', 'AUDIT', 'AVERT', 'AVOID',
  'AWAKE', 'AWARD', 'AWARE', 'AWFUL', 'BACON', 'BADGE', 'BADLY', 'BAGEL',
  'BAKER', 'BANJO', 'BARGE', 'BASIC', 'BASIN', 'BASIS', 'BATCH', 'BEACH',
  'BEADS', 'BEAST', 'BEATS', 'BEGAN', 'BEGIN', 'BEING', 'BELLS', 'BELLY',
  'BELOW', 'BENCH', 'BERRY', 'BEGUN', 'BIBLE', 'BIRDS', 'BIRTH', 'BITES',
  'BLACK', 'BLADE', 'BLAME', 'BLANK', 'BLAST', 'BLAZE', 'BLEND', 'BLIND',
  'BLOCK', 'BLOOD', 'BLOOM', 'BLUES', 'BLUFF', 'BLUNT', 'BOARD', 'BOAST',
  'BOATS', 'BONUS', 'BOOKS', 'BOOST', 'BOOTH', 'BOOTS', 'BOOTY', 'BORNE',
  'BOUND', 'BOWLS', 'BOXES', 'BRACE', 'BRAID', 'BRAIN', 'BRAND', 'BRAVE',
  'BREAD', 'BREAK', 'BREED', 'BRICK', 'BRIDE', 'BRIEF', 'BRING', 'BRINK',
  'BRISK', 'BROAD', 'BROKE', 'BROOK', 'BROOM', 'BROTH', 'BROWN', 'BRUSH',
  'BRUTE', 'BUCKS', 'BUDDY', 'BUDGE', 'BUGGY', 'BUILD', 'BUILT', 'BUNCH',
  'BUNNY', 'BURNT', 'BURST', 'BUSES', 'BUSHY', 'BUYER', 'BYTES', 'CABIN',
  'CABLE', 'CAGEY', 'CAKES', 'CALMS', 'CAMEO', 'CAMPS', 'CANAL', 'CANDY',
  'CANOE', 'CAPES', 'CARDS', 'CARED', 'CARES', 'CARGO', 'CARRY', 'CARTS',
  'CASES', 'CASTS', 'CATCH', 'CAUSE', 'CEASE', 'CEDAR', 'CELLS', 'CHAIN',
  'CHAIR', 'CHALK', 'CHAMP', 'CHANG', 'CHAOS', 'CHARM', 'CHART', 'CHASE',
  'CHEAP', 'CHECK', 'CHEEK', 'CHEER', 'CHESS', 'CHEST', 'CHIEF', 'CHILD',
  'CHILL', 'CHIPS', 'CHOIR', 'CHOSE', 'CHUNK', 'CHURN', 'CIGAR', 'CINCH',
  'CIRCA', 'CITED', 'CITES', 'CIVIL', 'CLAIM', 'CLAMP', 'CLANG', 'CLANK',
  'CLANS', 'CLAPS', 'CLASH', 'CLASP', 'CLASS', 'CLAWS', 'CLEAN', 'CLEAR',
  'CLEFT', 'CLERK', 'CLICK', 'CLIFF', 'CLIMB', 'CLING', 'CLINK',
  'CLIPS', 'CLOCK', 'CLONE', 'CLOSE', 'CLOTH', 'CLOUD', 'CLOVE', 'CLUBS',
  'CLUES', 'CLUMP', 'CLUNG', 'COACH', 'COAST', 'COATS', 'COBRA', 'COCKS',
  'COCOA', 'CODES', 'COILS', 'COINS', 'COLDS', 'COLON', 'COLOR', 'COMBS',
  'COMET', 'COMIC', 'COMMA', 'CONES', 'COOKS', 'COOLS', 'COPES', 'COUPE',
  'CORDS', 'CORES', 'CORKS', 'CORNS', 'COSTS', 'COUCH', 'COUGH', 'COULD',
  'COUNT', 'COURT', 'COVER', 'COVES', 'COVET', 'COWLS', 'CRABS', 'CRAFT',
  'CRAMP', 'CRANE', 'CRANK', 'CRASH', 'CRATE', 'CRAVE', 'CRAWL', 'CRAZE',
  'CRAZY', 'CREAK', 'CREAM', 'CREED', 'CREEK', 'CREEP', 'CREST', 'CREWS',
  'CRIBS', 'CRIED', 'CRIES', 'CRIME', 'CRISP', 'CROAK', 'CROCK', 'CRONE',
  'CRONY', 'CROOK', 'CROPS', 'CROSS', 'CROWD', 'CROWN', 'CRUDE', 'CRUEL',
  'CRUMB', 'CRUSH', 'CRUST', 'CRYPT', 'CUBES', 'CUBIC', 'CUFFS', 'CULLS',
  'CULTS', 'CUPID', 'CURBS', 'CURED', 'CURES', 'CURLS', 'CURLY', 'CURRY',
  'CURSE', 'CURVE', 'CYCLE', 'DADDY', 'DAILY', 'DAIRY', 'DAISY', 'DALES',
  'DALLY', 'DAMES', 'DAMNS', 'DANCE', 'DANDY', 'DARES', 'DARKS', 'DARNS',
  'DARTS', 'DATED', 'DATES', 'DATUM', 'DAUNT', 'DAWNS', 'DAZED', 'DEALS',
  'DEALT', 'DEANS', 'DEARS', 'DEATH', 'DEBTS', 'DEBUG', 'DEBUT', 'DECAL',
  'DECAY', 'DECKS', 'DECOR', 'DECOY', 'DEEDS', 'DEEMS', 'DEEPS', 'DEERS',
  'DEFER', 'DELLS', 'DELTA', 'DELVE', 'DEMON', 'DEMOS', 'DENSE', 'DENTS',
  'DEPOT', 'DEPTH', 'DERBY', 'DESKS', 'DETER', 'DEUCE', 'DEVIL', 'DIRTY', 'DIALS',
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Shift every letter of `word` forward `steps` places (A -> B, Z -> A). */
export function shiftWord(word, steps) {
  const n = ((steps % 26) + 26) % 26;
  if (n === 0) return word;
  let out = '';
  for (const letter of word) {
    const at = ALPHABET.indexOf(letter);
    out += at === -1 ? letter : ALPHABET[(at + n) % 26];
  }
  return out;
}

/** The alphabet as it reads under the current shift: A -> ?, B -> ?, ... */
export function shiftMap(steps) {
  return shiftWord(ALPHABET, steps);
}

/** A five-letter guess is any five letters A-Z. */
export function isGuess(text) {
  return /^[A-Z]{5}$/.test(text);
}

/** Pick the hidden word for a seed: the same seed always hides the same word. */
export function pickWord(seed) {
  const n = Math.abs(Math.floor(seed)) % WORDS.length;
  return WORDS[n];
}
