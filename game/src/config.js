// The fixed facts of the game: the playfield, the palette, where every hotspot
// lives, what every object is called, and every line anyone in the cottage says.
// Nothing here changes while the game runs; state.js owns all of that.
export const FIELD = { width: 1280, height: 720 };

// The scene owns the top of the frame; the inventory strip owns the bottom bar.
export const SCENE_BOTTOM = 648;
export const INVENTORY_TOP = 648;
export const INVENTORY_HEIGHT = 72;

export const PALETTE = {
  backdrop: '#0d1520',
  wall: '#3a2c22',
  wallDark: '#2c211a',
  floor: '#4a3423',
  floorLine: '#3a2818',
  beam: '#8a6a2a',
  windowNight: '#16283e',
  windowSea: '#1d3a52',
  rain: '#9fc4e8',
  fire: '#ff9a3c',
  ember: '#ff5a1f',
  gold: '#f2c14e',
  goldDim: '#a8853a',
  brass: '#c9973f',
  chestWood: '#6b4423',
  chestTrim: '#8a6a2a',
  text: '#f5ead2',
  muted: '#cbb98f',
  panel: 'rgba(16, 12, 8, 0.88)',
  panelEdge: '#f2c14e',
  inventoryBg: '#1c1710',
  inventoryEdge: '#5a4a2a',
  slotBg: '#2a2115',
  selected: '#f2c14e',
  hotspot: '#ffd766',
  dialogueName: '#ffd766',
  miraCoat: '#a33327',
  miraScarf: '#f2c14e',
  miraSkin: '#e8b98a',
  miraHair: '#4a2f1d',
  catFur: '#5a5a66',
  catBelly: '#c9c9d4',
  lampGlass: '#ffe9a8',
  lampDark: '#3a3a44',
};

// Every hotspot: an id, a label the player sees, a shape to click, and the
// verbs it answers. Rectangles are {x, y, w, h}; the window is a circle.
export const HOTSPOTS = [
  {
    id: 'lantern', label: 'Brass Lantern', kind: 'rect', labelAt: 'below',
    x: 596, y: 96, w: 92, h: 190,
    hint: 'The lamp that keeps the ships off the rocks.',
  },
  {
    id: 'window', label: 'Round Window', kind: 'circle', labelAt: 'above',
    cx: 196, cy: 190, r: 96,
    hint: 'Rain hammers the glass. The lighthouse stands out there, dark.',
  },
  {
    id: 'chest', label: 'Sea Chest', kind: 'rect', labelAt: 'above',
    x: 946, y: 410, w: 252, h: 150,
    hint: 'Mira’s sea chest. Salt-stained, iron-bound, locked.',
  },
  {
    id: 'cat', label: 'Brine the Cat', kind: 'rect', labelAt: 'above',
    x: 372, y: 468, w: 118, h: 88,
    hint: 'Brine, the lighthouse cat. She has seen every storm.',
  },
  {
    id: 'fireplace', label: 'Fireplace', kind: 'rect', labelAt: 'above',
    x: 48, y: 340, w: 252, h: 220,
    hint: 'A low fire mutters in the grate. It will not light a lamp.',
  },
];

// The things Mira carries. An item has an id, a name, and a one-line label.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Warm from Mira’s pocket.' },
  matches: { id: 'matches', name: 'Matches', blurb: 'Three matches left. Maybe four.' },
  oil: { id: 'oil', name: 'Oil Can', blurb: 'Lamp oil. Heavy, and full.' },
};

// Everything anyone says. A line is { who, text }.
export const LINES = {
  intro: { who: 'MIRA', text: 'The lamp’s gone dark — and the storm is rolling in off the bay.' },
  lanternDark: { who: 'MIRA', text: 'Dark. The wick is dry as old rope. It needs oil — and the oil is in the chest.' },
  lanternMatches: { who: 'MIRA', text: 'A match on a dry wick? That would only waste a good match.' },
  lanternLit: { who: 'MIRA', text: 'There. The light is back on. Ships are safe tonight.' },
  lanternLitAgain: { who: 'MIRA', text: 'The lamp burns steady. Let the storm do its worst.' },
  chestLocked: { who: 'MIRA', text: 'Locked tight. The brass key should fit — it always has.' },
  chestUnlocked: { who: 'MIRA', text: 'The oil can! Full, thank the sea. The lantern is waiting.' },
  chestOpen: { who: 'MIRA', text: 'Empty now, but for the smell of salt and old rope.' },
  chestKeyWrong: { who: 'MIRA', text: 'That won’t open it. Only the brass key fits this lock.' },
  windowFirst: { who: 'MIRA', text: 'Out there, past the rain: the lighthouse, dark as a held breath.' },
  windowLit: { who: 'MIRA', text: 'Look — the beam cuts through the rain. They’ll see it for miles.' },
  windowAgain: { who: 'MIRA', text: 'Rain, rain, and more rain. The sea is in a mood tonight.' },
  catFirst: { who: 'BRINE', text: 'Mrrp. (Brine headbutts your hand, then goes back to watching the fire.)' },
  catAgain: { who: 'BRINE', text: 'Purrrr. (Brine remembers you. She always does.)' },
  catLit: { who: 'BRINE', text: 'Mrrrow! (Brine stares at the lit lamp, proud as if she lit it herself.)' },
  fireFirst: { who: 'MIRA', text: 'The fire is low but alive. It warms the room, not the lamp.' },
  fireMatches: { who: 'MIRA', text: 'The embers catch the match at once — a brave little flame.' },
  fireAgain: { who: 'MIRA', text: 'Embers wink in the grate. The kettle can wait until morning.' },
  oilOnChest: { who: 'MIRA', text: 'The oil belongs in the lamp, not on the chest.' },
  oilOnCat: { who: 'MIRA', text: 'Brine dodges the can. “Not on the fur,” she seems to say.' },
  oilOnWindow: { who: 'MIRA', text: 'Oil on the window would only blur the storm.' },
  oilOnFire: { who: 'MIRA', text: 'Oil near an open flame? Not while I’m keeper here.' },
  keyOnLantern: { who: 'MIRA', text: 'The lamp has no keyhole. It wants oil, not a key.' },
  keyOnCat: { who: 'MIRA', text: 'Brine sniffs the key, unimpressed. She has seen keys before.' },
  keyOnWindow: { who: 'MIRA', text: 'The window doesn’t lock. The storm comes in anyway.' },
  keyOnFire: { who: 'MIRA', text: 'The key would only get hot. Leave it in my pocket.' },
  matchesOnChest: { who: 'MIRA', text: 'A match won’t pick that lock. The key will.' },
  matchesOnCat: { who: 'MIRA', text: 'Brine backs away from the match. Fair enough, little one.' },
  matchesOnWindow: { who: 'MIRA', text: 'A match against the rain? The rain would win.' },
  win: { who: 'MIRA', text: 'The light is back on. Ships are safe tonight — and so are we.' },
};
