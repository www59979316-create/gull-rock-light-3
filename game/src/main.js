// Gull Rock Light — the engine: canvas, input, walking, dialogue, satchel.
// Click to walk; arriving at a thing uses it. Click a satchel item to hold it
// ready, then click a thing to use the one on the other. Space advances talk.

import { createState, ITEMS, has, give, take } from './state.js';
import { INTRO, LETTER, TEXT, WRONG_COMBOS, tomasFirstTalk, tomasAgain, gullLine } from './script.js';
import { paintScene, drawWren, drawItemIcon, paintEnding, W, H } from './art.js';
import { sfx } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const FLOOR_Y = 668;
const state = createState();
let hoverHotspot = null;
let hoverSlot = -1;
let shotHoverId = null;
let lastStepAt = 0;

// ------------------------------------------------------------------ dialogue

function say(lines, onDone = null) {
  state.dialogue = { lines, index: 0, onDone };
  announce();
}

function narrate(text, onDone = null) {
  say([{ who: '', text }], onDone);
}

function announce() {
  const d = state.dialogue;
  if (d && status) {
    const line = d.lines[d.index];
    status.textContent = line.who ? `${line.who}: ${line.text}` : line.text;
  }
}

function advanceDialogue() {
  const d = state.dialogue;
  if (!d) return;
  sfx.blip();
  d.index += 1;
  if (d.index >= d.lines.length) {
    state.dialogue = null;
    if (d.onDone) d.onDone();
  } else {
    announce();
  }
}

// ------------------------------------------------------------------ actions

const api = {
  state,
  say,
  narrate,
  sfx,
  give(item) { give(state, item); },
  take(item) { take(state, item); },
  goto(scene, x) {
    state.scene = scene;
    state.wren.x = x;
    state.wren.targetX = null;
    state.wren.pending = null;
    hoverHotspot = null;
  },
};

function endGame() {
  state.ended = true;
  state.endedAt = performance.now();
}

function restart() {
  const fresh = createState();
  fresh.startedAt = performance.now();
  Object.assign(state, fresh);
  state.wren.x = 420;
  say(INTRO);
}

// ------------------------------------------------------------------ hotspots
// Rects match the paintings in art.js. Later entries win the hit test, so
// small specific things (the crank, the flask) sit after the big ones.

const HOTSPOTS = {
  cottage: [
    {
      id: 'cwindow', label: () => 'Cottage Window', rect: { x: 84, y: 124, w: 192, h: 212 }, stand: 210,
      use(item) {
        if (item) return false;
        narrate('Beyond the glass: the yard, the tower, and a tall dark where the light ought to be.');
        return true;
      },
    },
    {
      id: 'stove', label: () => 'Iron Stove', rect: { x: 322, y: 386, w: 148, h: 218 }, stand: 480,
      use(item) {
        if (item) return false;
        narrate(TEXT.stove);
        return true;
      },
    },
    {
      id: 'cabinet', label: () => (state.flags.cabinetOpen ? 'Cabinet' : 'Locked Cabinet'), rect: { x: 536, y: 296, w: 168, h: 308 }, stand: 620,
      use(item) {
        const f = state.flags;
        if (item === 'key') {
          if (f.cabinetOpen) return false;
          f.cabinetOpen = true;
          sfx.unlock();
          narrate(TEXT.cabinetUnlock);
          return true;
        }
        if (item) return false;
        if (!f.cabinetOpen) {
          sfx.denied();
          narrate(TEXT.cabinetLocked);
        } else if (!f.hasFlask) {
          narrate(TEXT.cabinetFlask);
        } else {
          narrate(TEXT.cabinetEmpty);
        }
        return true;
      },
    },
    {
      id: 'flask', label: () => 'Oil Flask', rect: { x: 588, y: 388, w: 64, h: 66 }, stand: 620,
      when: () => state.flags.cabinetOpen && !state.flags.hasFlask,
      use(item) {
        if (item) return false;
        state.flags.hasFlask = true;
        give(state, 'flask');
        sfx.take();
        narrate(TEXT.flaskTake);
        return true;
      },
    },
    {
      id: 'table', label: () => 'Candle', rect: { x: 724, y: 470, w: 112, h: 134 }, stand: 782,
      use(item) {
        if (item) return false;
        narrate(TEXT.candle);
        return true;
      },
    },
    {
      id: 'tomas', label: () => 'Tomas', rect: { x: 866, y: 396, w: 220, h: 236 }, stand: 828,
      use(item) {
        if (item) return false;
        const f = state.flags;
        if (!f.talkedTomas) {
          say(tomasFirstTalk(f), () => {
            f.talkedTomas = true;
            if (!f.hasStriker) {
              f.hasStriker = true;
              give(state, 'striker');
              sfx.take();
            }
          });
        } else {
          say(tomasAgain(f));
        }
        return true;
      },
    },
    {
      id: 'door', label: () => 'Door to the Yard', rect: { x: 1112, y: 276, w: 134, h: 348 }, stand: 1168,
      use(item) {
        if (item) return false;
        api.goto('yard', 252);
        return true;
      },
    },
  ],
  yard: [
    {
      id: 'sea', label: () => 'The Sea', rect: { x: 0, y: 300, w: 470, h: 170 }, stand: 320,
      use(item) {
        if (item) return false;
        narrate(TEXT.sea);
        return true;
      },
    },
    {
      id: 'cottageDoor', label: () => 'Cottage Door', rect: { x: 168, y: 486, w: 66, h: 154 }, stand: 204,
      use(item) {
        if (item) return false;
        api.goto('cottage', 1150);
        return true;
      },
    },
    {
      id: 'well', label: () => 'The Well', rect: { x: 462, y: 440, w: 190, h: 210 }, stand: 545,
      use(item) {
        if (item) return false;
        narrate(TEXT.wellLook);
        return true;
      },
    },
    {
      id: 'crank', label: () => 'Well Crank', rect: { x: 630, y: 478, w: 84, h: 84 }, stand: 606,
      when: () => !state.flags.crankTaken,
      use(item) {
        const f = state.flags;
        if (item === 'flask') {
          if (f.crankOiled) {
            narrate('The crank is already slick with oil and shining about it.');
            return true;
          }
          f.crankOiled = true;
          sfx.pour();
          narrate(TEXT.crankOil);
          return true;
        }
        if (item) return false;
        if (!f.crankOiled) {
          f.crankTried = true;
          sfx.creak();
          narrate(TEXT.crankStuck);
        } else {
          f.crankTaken = true;
          give(state, 'crank');
          sfx.take();
          narrate(TEXT.crankTake);
        }
        return true;
      },
    },
    {
      id: 'gull', label: () => 'The Gull', rect: { x: 724, y: 398, w: 120, h: 96 }, stand: 762,
      use(item) {
        if (item) return false;
        sfx.squawk();
        say([{ who: 'Gull', text: gullLine(state) }], () => { state.gullTalks += 1; });
        return true;
      },
    },
    {
      id: 'winch', label: () => 'Door Winch', rect: { x: 1168, y: 540, w: 84, h: 120 }, stand: 1128,
      use(item) {
        const f = state.flags;
        if (item === 'crank') {
          if (f.doorOpen) return false;
          f.doorOpen = true;
          take(state, 'crank');
          sfx.rattle();
          narrate(TEXT.winchTurn);
          return true;
        }
        if (item) return false;
        narrate(f.doorOpen ? TEXT.winchDone : TEXT.winchEmpty);
        return true;
      },
    },
    {
      id: 'towerDoor', label: () => 'Tower Door', rect: { x: 1036, y: 516, w: 108, h: 146 }, stand: 1090,
      use(item) {
        if (item) return false;
        if (!state.flags.doorOpen) {
          sfx.denied();
          narrate(TEXT.doorChained);
        } else {
          api.goto('lamp', 1082);
        }
        return true;
      },
    },
  ],
  lamp: [
    {
      id: 'window', label: () => 'Lamp-Room Window', rect: { x: 292, y: 140, w: 276, h: 336 }, stand: 436,
      use(item) {
        if (item) return false;
        const f = state.flags;
        if (!f.windowOpen) {
          f.windowOpen = true;
          sfx.creak();
          narrate(TEXT.windowOpen);
        } else {
          narrate('The Petrel\u2019s light holds steady on the water. She is waiting for an answer.');
        }
        return true;
      },
    },
    {
      id: 'lamp', label: () => 'The Great Lamp', rect: { x: 696, y: 238, w: 208, h: 306 }, stand: 646,
      use(item) {
        const f = state.flags;
        if (item === 'striker') {
          if (f.lampLit) return false;
          if (!f.windowOpen) {
            sfx.denied();
            narrate(TEXT.lampShutters);
            return true;
          }
          f.lampLit = true;
          sfx.spark();
          sfx.ignite();
          say([{ who: '', text: TEXT.lampStrike }], endGame);
          return true;
        }
        if (item) return false;
        narrate(TEXT.lampCold);
        return true;
      },
    },
    {
      id: 'hatch', label: () => 'Hatch — Down to the Yard', rect: { x: 1050, y: 486, w: 128, h: 178 }, stand: 1112,
      use(item) {
        if (item) return false;
        api.goto('yard', 1090);
        return true;
      },
    },
  ],
};

function sceneHotspots() {
  return HOTSPOTS[state.scene].filter((h) => !h.when || h.when());
}

function hotspotAt(x, y) {
  const list = sceneHotspots();
  for (let i = list.length - 1; i >= 0; i--) {
    const r = list[i].rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return list[i];
  }
  return null;
}

// ------------------------------------------------------------------ satchel

const SLOT = { x: 16, y: 726, size: 64, gap: 76 };

function slotAt(x, y) {
  if (y < SLOT.y - 6 || y > SLOT.y + SLOT.size + 6) return -1;
  for (let i = 0; i < state.satchel.length; i++) {
    const sx = SLOT.x + i * SLOT.gap;
    if (x >= sx - 4 && x <= sx + SLOT.size + 4) return i;
  }
  return -1;
}

function slotCenter(i) {
  return { x: SLOT.x + i * SLOT.gap + SLOT.size / 2, y: SLOT.y + SLOT.size / 2 };
}

// ------------------------------------------------------------------ input

function toGame(clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (clientX - r.left) * (W / r.width),
    y: (clientY - r.top) * (H / r.height),
  };
}

canvas.addEventListener('pointermove', (ev) => {
  const p = toGame(ev.clientX, ev.clientY);
  hoverSlot = slotAt(p.x, p.y);
  hoverHotspot = hoverSlot >= 0 ? null : hotspotAt(p.x, p.y);
});

canvas.addEventListener('pointerdown', (ev) => {
  const p = toGame(ev.clientX, ev.clientY);
  state.clicks += 1;
  if (state.ended) {
    restart();
    return;
  }
  if (state.dialogue) {
    advanceDialogue();
    return;
  }
  const slot = slotAt(p.x, p.y);
  if (slot >= 0) {
    const item = state.satchel[slot];
    if (state.selected === item) {
      if (item === 'letter') {
        state.flags.letterRead = true;
        say(LETTER, () => { state.selected = null; });
      } else {
        state.selected = null;
        sfx.blip();
      }
    } else {
      state.selected = item;
      sfx.blip();
    }
    return;
  }
  const hs = hotspotAt(p.x, p.y);
  if (hs) {
    const item = state.selected;
    walkTo(hs.stand, () => {
      const handled = hs.use(item);
      if (item) {
        state.selected = null;
        if (!handled) {
          sfx.denied();
          narrate(WRONG_COMBOS[`${item}:${hs.id}`] || (item === 'key' ? TEXT.keyOnWhat : TEXT.doesntWork));
        }
      }
    });
  } else {
    state.selected = null;
    walkTo(Math.max(36, Math.min(W - 36, p.x)), null);
  }
});

window.addEventListener('keydown', (ev) => {
  if (ev.code === 'Space' || ev.key === ' ') {
    ev.preventDefault();
    if (state.dialogue) advanceDialogue();
  }
});

function walkTo(x, pending) {
  state.wren.targetX = x;
  state.wren.pending = pending;
}

// ------------------------------------------------------------------ update

function update(dt, now) {
  const w = state.wren;
  if (w.targetX === null || w.targetX === undefined) {
    w.walking = false;
    return;
  }
  const dx = w.targetX - w.x;
  if (Math.abs(dx) <= 4) {
    w.x = w.targetX;
    w.targetX = null;
    w.walking = false;
    const pending = w.pending;
    w.pending = null;
    if (pending) pending();
    return;
  }
  w.face = dx > 0 ? 1 : -1;
  w.walking = true;
  w.x += Math.sign(dx) * Math.min(Math.abs(dx), 330 * dt);
  if (now - lastStepAt > 210) {
    lastStepAt = now;
    sfx.step();
  }
}

// ------------------------------------------------------------------ render

function wrapText(text, maxWidth, font) {
  ctx.font = font;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function verbText() {
  if (state.dialogue || state.ended) return '';
  if (hoverSlot >= 0) {
    const item = state.satchel[hoverSlot];
    if (!item) return '';
    if (state.selected === item) return item === 'letter' ? 'Read the Harbour Letter' : `Put away the ${ITEMS[item].name}`;
    return ITEMS[item].name;
  }
  if (hoverHotspot) {
    const label = hoverHotspot.label();
    return state.selected ? `Use ${ITEMS[state.selected].name} on ${label}` : label;
  }
  if (state.selected) return `${ITEMS[state.selected].name} — click a thing to use it, or click it again to put it away`;
  return '';
}

function drawLabel(hs) {
  const label = hs.label();
  ctx.font = '600 19px Georgia, serif';
  const w = ctx.measureText(label).width + 26;
  const x = Math.max(8, Math.min(W - w - 8, hs.rect.x + hs.rect.w / 2 - w / 2));
  const y = Math.max(8, hs.rect.y - 42);
  ctx.fillStyle = 'rgba(12,16,24,0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 32, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,179,75,0.65)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f3e9d2';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + 22);
  ctx.textAlign = 'left';
}

function drawSatchel() {
  ctx.fillStyle = 'rgba(9,12,17,0.9)';
  ctx.fillRect(0, 716, W, 84);
  ctx.fillStyle = 'rgba(232,179,75,0.35)';
  ctx.fillRect(0, 716, W, 2);
  state.satchel.forEach((item, i) => {
    const x = SLOT.x + i * SLOT.gap;
    const y = SLOT.y;
    ctx.fillStyle = '#1c232e';
    ctx.beginPath();
    ctx.roundRect(x, y, SLOT.size, SLOT.size, 9);
    ctx.fill();
    ctx.lineWidth = state.selected === item ? 3.5 : 1.5;
    ctx.strokeStyle = state.selected === item ? '#e8b34b' : (hoverSlot === i ? '#8b98a5' : '#3a4656');
    ctx.stroke();
    drawItemIcon(ctx, item, x + 4, y + 4);
  });
  if (state.selected) {
    ctx.fillStyle = '#e8b34b';
    ctx.font = '600 17px Georgia, serif';
    ctx.fillText(ITEMS[state.selected].name, SLOT.x + state.satchel.length * SLOT.gap + 14, SLOT.y + 38);
  }
}

function drawDialogue() {
  const d = state.dialogue;
  if (!d) return;
  const line = d.lines[d.index];
  ctx.fillStyle = 'rgba(13,17,24,0.94)';
  ctx.beginPath();
  ctx.roundRect(130, 576, 1020, 130, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,179,75,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  let y = 614;
  if (line.who) {
    ctx.fillStyle = '#e8b34b';
    ctx.font = '700 17px Georgia, serif';
    ctx.fillText(line.who.toUpperCase(), 162, y);
    y += 28;
  }
  ctx.fillStyle = '#f0e9d8';
  const lines = wrapText(line.text, 956, '22px Georgia, serif');
  ctx.font = '22px Georgia, serif';
  for (const l of lines.slice(0, 3)) {
    ctx.fillText(l, 162, y);
    y += 27;
  }
  ctx.fillStyle = 'rgba(240,233,216,0.55)';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(d.index + 1 < d.lines.length ? 'Space ▸' : 'Space ✓', 1118, 692);
  ctx.textAlign = 'left';
}

function drawVerb() {
  const text = verbText();
  if (!text) return;
  ctx.font = '600 20px Georgia, serif';
  const w = ctx.measureText(text).width + 34;
  const x = (W - w) / 2;
  ctx.fillStyle = 'rgba(12,16,24,0.82)';
  ctx.beginPath();
  ctx.roundRect(x, 14, w, 36, 10);
  ctx.fill();
  ctx.fillStyle = '#f3e9d2';
  ctx.textAlign = 'center';
  ctx.fillText(text, W / 2, 39);
  ctx.textAlign = 'left';
}

function render(now) {
  const t = state.shot ? 1500 : now;
  paintScene(ctx, state, t);
  const w = state.wren;
  const bob = w.walking && !state.shot ? Math.abs(Math.sin(now / 90)) * 3.5 : 0;
  drawWren(ctx, w.x, FLOOR_Y, w.face, -bob);
  const labelTarget = state.shot
    ? sceneHotspots().find((h) => h.id === shotHoverId) || null
    : (state.dialogue ? null : hoverHotspot);
  if (labelTarget && !state.ended) drawLabel(labelTarget);
  drawSatchel();
  drawVerb();
  drawDialogue();
  if (state.ended) {
    const secs = Math.max(0, Math.round((state.endedAt - state.startedAt) / 1000));
    const timeText = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    paintEnding(ctx, state, timeText);
  }
}

// ------------------------------------------------------------------ boot

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
if (shotName) {
  state.shot = shotName;
  const pose = applyShot(state, shotName);
  shotHoverId = pose.hover;
  if (pose.dialogue) state.dialogue = { lines: pose.dialogue, index: 0, onDone: null };
} else {
  say(INTRO);
}

let lastNow = performance.now();
function frame(now) {
  if (state.startedAt === null) state.startedAt = now;
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  if (!state.shot) update(dt, now);
  render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A handle for scripted playthroughs and screenshot checks: the live state,
// the current scene's active hotspots, and where the satchel slots sit.
window.__game = {
  state,
  hotspots: () => sceneHotspots().map((h) => ({ id: h.id, label: h.label(), rect: { ...h.rect }, stand: h.stand })),
  slots: () => state.satchel.map((item, i) => ({ item, ...slotCenter(i) })),
};
