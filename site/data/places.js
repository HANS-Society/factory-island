// Where each island sits on the map and how its marker looks. FI-1 adds factory (tasks/FI-1.md, SPEC.md section 2).
// x and y are fractions of the picture's width and height; label is the marker's name and the dock's; orb is the
// marker's round icon, as markup (the dock shows it too).
export const places = {
  earn: {
    x: 0.5052,
    y: 0.6596,
    label: 'Earn',
    orb: '<img src="art/ubai.svg" alt="">',
  },
  factory: {
    x: 0.6026,
    y: 0.1782,
    label: 'Factory',
    orb: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"'
      + ' stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M3 20V11l6 3V9l6 3 1-8h3l2 16H3Z"/><path d="M6.5 17h1m4 0h1m4 0h1"/></svg>',
  },
  swap: {
    x: 0.1761,
    y: 0.4836,
    label: 'Swap',
    orb: '⇄',
  },
  stake: {
    x: 0.8467,
    y: 0.3034,
    label: 'Stake',
    orb: '<img src="art/shans.svg" alt="">',
  },
  vote: {
    x: 0.3438,
    y: 0.256,
    label: 'Vote',
    orb: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="11" width="17" height="9" rx="2.5"/>'
      + '<path d="M8 11V5.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V11"/><path d="m9.6 7.9 1.6 1.5 3.2-3.4"/></svg>',
  },
  hub: {
    x: 0.5009,
    y: 0.3533,
    label: 'The Hub',
    orb: '<img src="art/hans-mark.svg" alt="">',
  },
};

// The dock's order, left to right. The markers and outlines are drawn in this order too.
export const order = ['earn', 'factory', 'swap', 'stake', 'vote', 'hub'];
