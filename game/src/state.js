// Gull Rock Light — game state.
// One plain object holds everything: where Wren is, what the satchel holds,
// and the flags the story hangs on. Nothing here touches the DOM or canvas.

export const ITEMS = {
  letter: { name: 'Harbour Letter' },
  key: { name: 'Brass Key' },
  flask: { name: 'Oil Flask' },
  striker: { name: 'Striker' },
  crank: { name: 'Well Crank' },
};

export function createState() {
  return {
    scene: 'cottage', // 'cottage' | 'yard' | 'lamp'
    wren: { x: 420, face: 1, walking: false, targetX: null, pending: null },
    satchel: ['letter', 'key'],
    selected: null, // item id held ready to use, or null
    flags: {
      letterRead: false,
      cabinetOpen: false,
      hasFlask: false,
      talkedTomas: false,
      hasStriker: false,
      crankTried: false,
      crankOiled: false,
      crankTaken: false,
      doorOpen: false,
      windowOpen: false,
      lampLit: false,
    },
    gullTalks: 0,
    clicks: 0,
    startedAt: null, // performance.now() of the first frame
    endedAt: null,
    ended: false,
    dialogue: null, // { lines: [{who, text}], index, onDone } while talking
    shot: null, // '?shot=' pose name, or null in a real game
  };
}

export function has(state, item) {
  return state.satchel.includes(item);
}

export function give(state, item) {
  if (!has(state, item)) state.satchel.push(item);
}

export function take(state, item) {
  state.satchel = state.satchel.filter((held) => held !== item);
  if (state.selected === item) state.selected = null;
}
