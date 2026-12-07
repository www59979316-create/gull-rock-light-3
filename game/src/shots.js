// Gull Rock Light — screenshot poses. Loading the game with ?shot=cover,
// ?shot=yard or ?shot=lamp arranges one frozen, composed frame for the
// screenshots in shots.json: a scene, a satchel, a place for Wren to stand,
// and (for the cover) a line of dialogue and a hotspot label on show.

export function applyShot(state, name) {
  const f = state.flags;
  if (name === 'yard') {
    state.scene = 'yard';
    f.cabinetOpen = true;
    f.hasFlask = true;
    f.hasStriker = true;
    f.crankOiled = true;
    state.satchel = ['letter', 'key', 'flask', 'striker'];
    state.wren.x = 596;
    state.wren.face = 1;
    return { dialogue: null, hover: 'crank' };
  }
  if (name === 'lamp') {
    state.scene = 'lamp';
    f.cabinetOpen = true;
    f.hasFlask = true;
    f.hasStriker = true;
    f.crankTaken = true;
    f.doorOpen = true;
    f.windowOpen = true;
    f.lampLit = true;
    state.satchel = ['letter', 'key', 'flask', 'striker'];
    state.wren.x = 612;
    state.wren.face = 1;
    return { dialogue: null, hover: 'lamp' };
  }
  // cover (and any unknown name): the cottage, the night just begun
  state.scene = 'cottage';
  state.satchel = ['letter', 'key'];
  state.wren.x = 255;
  state.wren.face = 1;
  return {
    dialogue: [
      { who: 'Tomas', text: 'Lamp oil\u2019s in the cabinet, Wren — and mind the well crank. Rust\u2019s had three nights at it, same as me.' },
    ],
    hover: 'cabinet',
  };
}
