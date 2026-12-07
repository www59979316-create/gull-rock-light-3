// Gull Rock Light — everything painted, in code, on the canvas.
// Warm hand-drawn look: layered gradients, soft shapes, a little grain.
// Scenes are 1280x800. Star fields come from a seeded generator so a posed
// screenshot is the same picture every time.

export const W = 1280;
export const H = 800;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const starRnd = mulberry32(20261207);
export const STARS = Array.from({ length: 130 }, () => ({
  x: starRnd() * W, y: starRnd() * 430, r: 0.6 + starRnd() * 1.5, tw: starRnd() * Math.PI * 2,
}));

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function ellipse(c, x, y, rx, ry) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function vgrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}

function grain(c, seed, n, x, y, w, h, alpha) {
  const rnd = mulberry32(seed);
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = '#000';
  for (let i = 0; i < n; i++) c.fillRect(x + rnd() * w, y + rnd() * h, 2, 2);
  c.restore();
}

// ---------------------------------------------------------------- characters

export function drawWren(c, x, floorY, face, bob) {
  const y = floorY + bob;
  c.save();
  c.translate(x, y);
  c.scale(face, 1);
  // boots and trousers
  c.fillStyle = '#2e3d46';
  c.fillRect(-13, -46, 10, 40);
  c.fillRect(4, -46, 10, 40);
  c.fillStyle = '#1d2226';
  c.fillRect(-15, -8, 13, 7);
  c.fillRect(3, -8, 13, 7);
  // coat — rust red, belted
  c.fillStyle = '#a03d2a';
  rr(c, -17, -96, 34, 56, 7);
  c.fill();
  c.fillStyle = '#7e2d1f';
  c.fillRect(-17, -58, 34, 6);
  // arm
  c.strokeStyle = '#a03d2a';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(12, -88);
  c.lineTo(22, -58);
  c.stroke();
  c.strokeStyle = '#e8b98d';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(22, -58);
  c.lineTo(24, -50);
  c.stroke();
  // satchel on the hip
  c.fillStyle = '#8a6a35';
  rr(c, -26, -70, 16, 20, 3);
  c.fill();
  c.fillStyle = '#6f5527';
  c.fillRect(-26, -70, 16, 6);
  // cream scarf
  c.fillStyle = '#efe3c2';
  rr(c, -12, -104, 24, 10, 4);
  c.fill();
  c.fillRect(6, -96, 7, 16);
  // head and bun
  c.fillStyle = '#eec39a';
  ellipse(c, 0, -116, 13, 14);
  c.fill();
  c.fillStyle = '#5d3a22';
  c.beginPath();
  c.arc(0, -121, 13, Math.PI * 1.02, Math.PI * 2.05);
  c.fill();
  ellipse(c, -9, -128, 6, 5);
  c.fill();
  // eye
  c.fillStyle = '#2b1c10';
  c.fillRect(6, -117, 3, 4);
  c.restore();
}

export function drawTomas(c, t) {
  const breathe = Math.sin(t / 700) * 1.6;
  // armchair
  c.fillStyle = '#5e2f28';
  rr(c, 878, 408, 196, 218, 26);
  c.fill();
  c.fillStyle = '#6f3a30';
  rr(c, 894, 428, 164, 150, 20);
  c.fill();
  c.fillStyle = '#53291f';
  rr(c, 866, 500, 34, 110, 14);
  c.fill();
  rr(c, 1052, 500, 34, 110, 14);
  c.fill();
  // blanket over his legs, plaid
  c.fillStyle = '#7a4a6b';
  c.beginPath();
  c.moveTo(916, 540);
  c.lineTo(1036, 540);
  c.lineTo(1050, 622);
  c.lineTo(902, 622);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(240,220,190,0.35)';
  c.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(922 + i * 44, 542);
    c.lineTo(932 + i * 44, 620);
    c.stroke();
  }
  // boots poking out
  c.fillStyle = '#241a12';
  ellipse(c, 928, 628, 16, 8);
  c.fill();
  ellipse(c, 1026, 628, 16, 8);
  c.fill();
  // torso — grey-blue cardigan
  c.fillStyle = '#4d5f6e';
  rr(c, 928, 452 + breathe * 0.4, 96, 96, 18);
  c.fill();
  c.fillStyle = '#3d4c59';
  c.fillRect(970, 456 + breathe * 0.4, 10, 88);
  // arms resting
  c.strokeStyle = '#4d5f6e';
  c.lineWidth = 15;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(934, 470 + breathe * 0.4);
  c.lineTo(890, 522);
  c.stroke();
  c.beginPath();
  c.moveTo(1018, 470 + breathe * 0.4);
  c.lineTo(1062, 522);
  c.stroke();
  c.fillStyle = '#dfa97e';
  ellipse(c, 888, 528, 9, 7);
  c.fill();
  ellipse(c, 1064, 528, 9, 7);
  c.fill();
  // head — grey hair, flat cap, feverish nose
  c.fillStyle = '#e8b98d';
  ellipse(c, 976, 424 + breathe, 26, 28);
  c.fill();
  c.fillStyle = '#c9c9c4';
  c.beginPath();
  c.arc(976, 414 + breathe, 27, Math.PI * 1.05, Math.PI * 1.95);
  c.fill();
  c.fillStyle = '#37424c';
  rr(c, 944, 396 + breathe, 64, 14, 6);
  c.fill();
  c.fillRect(938, 406 + breathe, 76, 6);
  c.fillStyle = '#d96f4e';
  ellipse(c, 982, 432 + breathe, 6, 5);
  c.fill();
  c.fillStyle = '#3a2a1a';
  c.fillRect(958, 424 + breathe, 5, 4);
  c.fillRect(988, 424 + breathe, 5, 4);
}

export function drawGull(c, x, y, t) {
  const tilt = Math.floor(t / 2400) % 2 === 0 ? -0.12 : 0.16;
  c.save();
  c.translate(x, y);
  // tail
  c.fillStyle = '#cfd6da';
  c.beginPath();
  c.moveTo(-34, -8);
  c.lineTo(-58, -18);
  c.lineTo(-54, -2);
  c.lineTo(-36, 4);
  c.closePath();
  c.fill();
  // body
  c.fillStyle = '#eef1f2';
  ellipse(c, 0, 0, 38, 24);
  c.fill();
  c.fillStyle = '#d7dee2';
  ellipse(c, -6, 4, 26, 15);
  c.fill();
  // head
  c.save();
  c.translate(30, -20);
  c.rotate(tilt);
  c.fillStyle = '#f4f6f7';
  ellipse(c, 0, 0, 16, 14);
  c.fill();
  // beak
  c.fillStyle = '#e8930c';
  c.beginPath();
  c.moveTo(13, -2);
  c.lineTo(32, 2);
  c.lineTo(13, 6);
  c.closePath();
  c.fill();
  c.fillStyle = '#22252a';
  ellipse(c, 5, -4, 2.6, 3.2);
  c.fill();
  c.restore();
  // legs
  c.strokeStyle = '#e8930c';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-4, 20);
  c.lineTo(-4, 34);
  c.moveTo(8, 20);
  c.lineTo(8, 34);
  c.stroke();
  c.restore();
}

// ---------------------------------------------------------------- item icons

export function drawItemIcon(c, item, x, y) {
  c.save();
  c.translate(x, y);
  if (item === 'letter') {
    c.fillStyle = '#efe6cc';
    rr(c, 2, 10, 52, 36, 3);
    c.fill();
    c.strokeStyle = '#b8a888';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(3, 12);
    c.lineTo(28, 30);
    c.lineTo(53, 12);
    c.stroke();
    c.fillStyle = '#b3402e';
    ellipse(c, 28, 34, 6, 6);
    c.fill();
  } else if (item === 'key') {
    c.strokeStyle = '#d9a441';
    c.lineWidth = 6;
    ellipse(c, 16, 20, 10, 10);
    c.stroke();
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(24, 27);
    c.lineTo(46, 44);
    c.stroke();
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(38, 40);
    c.lineTo(46, 34);
    c.moveTo(44, 46);
    c.lineTo(52, 40);
    c.stroke();
  } else if (item === 'flask') {
    c.fillStyle = '#8a5a20';
    rr(c, 22, 4, 12, 10, 2);
    c.fill();
    c.fillStyle = 'rgba(214,164,65,0.85)';
    c.beginPath();
    c.moveTo(20, 14);
    c.lineTo(36, 14);
    c.lineTo(44, 30);
    c.lineTo(44, 46);
    c.quadraticCurveTo(44, 54, 36, 54);
    c.lineTo(20, 54);
    c.quadraticCurveTo(12, 54, 12, 46);
    c.lineTo(12, 30);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,230,170,0.5)';
    c.fillRect(17, 20, 5, 28);
  } else if (item === 'striker') {
    c.strokeStyle = '#9aa4ab';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(24, 28, 16, Math.PI * 0.35, Math.PI * 1.75);
    c.stroke();
    c.fillStyle = '#5c5348';
    c.beginPath();
    c.moveTo(38, 34);
    c.lineTo(52, 26);
    c.lineTo(54, 40);
    c.lineTo(42, 48);
    c.closePath();
    c.fill();
    c.fillStyle = '#ffd98a';
    ellipse(c, 34, 22, 3, 3);
    c.fill();
  } else if (item === 'crank') {
    c.strokeStyle = '#7d8891';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(8, 44);
    c.lineTo(30, 44);
    c.lineTo(30, 22);
    c.lineTo(46, 22);
    c.stroke();
    c.fillStyle = '#6f4a26';
    rr(c, 42, 12, 10, 20, 5);
    c.fill();
    c.fillStyle = '#454f57';
    ellipse(c, 8, 44, 7, 7);
    c.fill();
  }
  c.restore();
}

// ---------------------------------------------------------------- scenes

function paintCottage(c, s, t) {
  const f = s.flags;
  // plank walls
  c.fillStyle = vgrad(c, 0, 620, [[0, '#5d3f26'], [1, '#46301c']]);
  c.fillRect(0, 0, W, 620);
  c.strokeStyle = 'rgba(0,0,0,0.18)';
  c.lineWidth = 2;
  for (let x = 80; x < W; x += 96) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, 620);
    c.stroke();
  }
  grain(c, 11, 260, 0, 0, W, 620, 0.05);
  // floor
  c.fillStyle = vgrad(c, 620, H, [[0, '#6e4e2c'], [1, '#4c3319']]);
  c.fillRect(0, 620, W, 180);
  c.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let x = 30; x < W; x += 130) {
    c.beginPath();
    c.moveTo(x, 624);
    c.lineTo(x - 30, 800);
    c.stroke();
  }
  // rug
  c.fillStyle = '#7d3b34';
  ellipse(c, 640, 700, 240, 42);
  c.fill();
  c.fillStyle = '#96604a';
  ellipse(c, 640, 700, 190, 30);
  c.fill();

  // window with the night in it
  c.fillStyle = '#2a1c10';
  rr(c, 84, 124, 192, 212, 8);
  c.fill();
  const sky = vgrad(c, 130, 330, [[0, '#14263f'], [1, '#274a6b']]);
  c.fillStyle = sky;
  rr(c, 94, 134, 172, 192, 5);
  c.fill();
  c.fillStyle = '#e9eef2';
  for (const st of STARS.slice(0, 26)) {
    c.globalAlpha = 0.5 + 0.4 * Math.sin(t / 900 + st.tw);
    c.fillRect(96 + (st.x % 168), 138 + (st.y % 180), 2, 2);
  }
  c.globalAlpha = 1;
  c.fillStyle = '#f2e8c8';
  ellipse(c, 226, 176, 21, 21);
  c.fill();
  c.fillStyle = '#d9cf9f';
  ellipse(c, 218, 170, 5, 4);
  c.fill();
  c.strokeStyle = '#2a1c10';
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(180, 134);
  c.lineTo(180, 326);
  c.moveTo(94, 230);
  c.lineTo(266, 230);
  c.stroke();

  // stove with kettle and embers
  c.fillStyle = '#22242a';
  c.fillRect(388, 180, 26, 210);
  c.fillStyle = '#2f3238';
  rr(c, 322, 386, 148, 218, 12);
  c.fill();
  c.fillStyle = '#1b1d22';
  rr(c, 352, 452, 88, 84, 8);
  c.fill();
  const ember = 0.65 + 0.3 * Math.sin(t / 260);
  c.fillStyle = `rgba(255,${Math.floor(120 + 60 * ember)},40,${0.55 + 0.3 * ember})`;
  rr(c, 362, 492, 68, 34, 5);
  c.fill();
  c.fillStyle = '#454a52';
  ellipse(c, 396, 372, 34, 16);
  c.fill();
  c.fillRect(366, 372, 60, 16);
  c.fillStyle = '#31353c';
  c.beginPath();
  c.moveTo(424, 366);
  c.lineTo(448, 352);
  c.lineTo(452, 362);
  c.lineTo(430, 376);
  c.closePath();
  c.fill();

  // cabinet — locked, or open with the flask inside
  c.fillStyle = '#4a2f18';
  rr(c, 536, 296, 168, 308, 8);
  c.fill();
  c.fillStyle = '#5d3c20';
  rr(c, 546, 306, 148, 288, 5);
  c.fill();
  if (!f.cabinetOpen) {
    c.strokeStyle = '#3a2412';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(620, 312);
    c.lineTo(620, 588);
    c.stroke();
    c.fillStyle = '#2e1d0d';
    rr(c, 560, 330, 46, 110, 4);
    c.fill();
    rr(c, 634, 330, 46, 110, 4);
    c.fill();
    // lock plate
    c.fillStyle = '#c9a227';
    ellipse(c, 620, 452, 13, 16);
    c.fill();
    c.fillStyle = '#3a2c07';
    ellipse(c, 620, 448, 4, 5);
    c.fill();
    c.fillRect(618, 448, 4, 10);
  } else {
    // doors swung wide
    c.fillStyle = '#4f3319';
    c.beginPath();
    c.moveTo(546, 306);
    c.lineTo(508, 330);
    c.lineTo(508, 570);
    c.lineTo(546, 594);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(694, 306);
    c.lineTo(732, 330);
    c.lineTo(732, 570);
    c.lineTo(694, 594);
    c.closePath();
    c.fill();
    // dark inside, a shelf, and the flask if it is still there
    c.fillStyle = '#241407';
    c.fillRect(552, 316, 136, 268);
    c.fillStyle = '#3c2410';
    c.fillRect(552, 452, 136, 8);
    if (!f.hasFlask) drawItemIcon(c, 'flask', 592, 392);
    c.fillStyle = 'rgba(230,190,120,0.20)';
    c.fillRect(552, 316, 136, 10);
  }

  // little table and candle
  c.fillStyle = '#4a2f18';
  c.fillRect(724, 520, 112, 14);
  c.fillRect(736, 534, 12, 70);
  c.fillRect(812, 534, 12, 70);
  c.fillStyle = '#e8e2d2';
  c.fillRect(772, 478, 14, 42);
  const flick = Math.sin(t / 130) * 2 + Math.sin(t / 47) * 1.2;
  const glow = c.createRadialGradient(779, 462, 2, 779, 462, 90);
  glow.addColorStop(0, 'rgba(255,190,90,0.5)');
  glow.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = glow;
  ellipse(c, 779, 462, 90, 90);
  c.fill();
  c.fillStyle = '#ffb84d';
  c.beginPath();
  c.ellipse(779 + flick * 0.4, 462, 6, 13 + flick, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#fff3c4';
  ellipse(c, 779 + flick * 0.4, 466, 3, 6);
  c.fill();

  drawTomas(c, t);

  // door to the yard
  c.fillStyle = '#3a2412';
  rr(c, 1112, 276, 134, 348, 8);
  c.fill();
  c.fillStyle = '#54381d';
  rr(c, 1124, 288, 110, 324, 5);
  c.fill();
  c.fillStyle = '#412a13';
  rr(c, 1140, 310, 78, 120, 4);
  c.fill();
  rr(c, 1140, 460, 78, 120, 4);
  c.fill();
  c.fillStyle = '#c9a227';
  ellipse(c, 1218, 456, 7, 7);
  c.fill();
  // cold air breathing under the door
  c.fillStyle = 'rgba(170,200,235,0.16)';
  c.fillRect(1124, 606, 110, 6);
}

function paintYard(c, s, t) {
  const f = s.flags;
  // sky
  c.fillStyle = vgrad(c, 0, 480, [[0, '#0b1728'], [0.7, '#1b3552'], [1, '#2c4f6e']]);
  c.fillRect(0, 0, W, 480);
  for (const st of STARS) {
    c.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t / 1100 + st.tw));
    c.fillStyle = '#e9eef2';
    c.fillRect(st.x, st.y, st.r, st.r);
  }
  c.globalAlpha = 1;
  c.fillStyle = '#f2e8c8';
  ellipse(c, 180, 108, 34, 34);
  c.fill();
  c.fillStyle = '#e0d5a8';
  ellipse(c, 168, 98, 8, 6);
  c.fill();
  ellipse(c, 192, 120, 6, 5);
  c.fill();
  // sea across the whole horizon, moonlight on it (the cliff covers it below)
  c.fillStyle = vgrad(c, 300, 500, [[0, '#274b66'], [1, '#16283e']]);
  c.fillRect(0, 300, W, 200);
  c.strokeStyle = 'rgba(230,238,200,0.35)';
  c.lineWidth = 2;
  const rnd = mulberry32(7);
  for (let i = 0; i < 26; i++) {
    const y = 316 + rnd() * 160;
    const len = 12 + rnd() * 44;
    const x = 150 + rnd() * 130 - Math.abs(340 - y) * 0.12;
    c.globalAlpha = 0.14 + rnd() * 0.3;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + len, y);
    c.stroke();
  }
  c.globalAlpha = 1;
  // cliff ground
  c.fillStyle = vgrad(c, 470, H, [[0, '#5c5148'], [0.25, '#4c4238'], [1, '#33291f']]);
  c.beginPath();
  c.moveTo(0, 486);
  c.lineTo(340, 462);
  c.lineTo(760, 476);
  c.lineTo(1280, 452);
  c.lineTo(1280, 800);
  c.lineTo(0, 800);
  c.closePath();
  c.fill();
  grain(c, 23, 300, 0, 480, W, 320, 0.06);
  // path stones
  c.fillStyle = 'rgba(220,210,190,0.13)';
  for (const [x, y, r] of [[420, 700, 34], [540, 726, 40], [690, 706, 30], [830, 724, 38], [960, 700, 30]]) {
    ellipse(c, x, y, r, r * 0.32);
    c.fill();
  }

  // cottage silhouette, lit window
  c.fillStyle = '#241a12';
  c.beginPath();
  c.moveTo(0, 640);
  c.lineTo(0, 380);
  c.lineTo(60, 380);
  c.lineTo(60, 330);
  c.lineTo(250, 330);
  c.lineTo(300, 380);
  c.lineTo(300, 640);
  c.closePath();
  c.fill();
  c.fillStyle = '#171008';
  c.beginPath();
  c.moveTo(-10, 386);
  c.lineTo(150, 306);
  c.lineTo(310, 386);
  c.closePath();
  c.fill();
  c.fillStyle = '#ffb84d';
  rr(c, 66, 430, 56, 66, 3);
  c.fill();
  c.strokeStyle = '#120c06';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(94, 430);
  c.lineTo(94, 496);
  c.stroke();
  // cottage door (back inside)
  c.fillStyle = '#120c06';
  rr(c, 168, 486, 66, 154, 4);
  c.fill();
  c.fillStyle = '#c9a227';
  ellipse(c, 222, 566, 5, 5);
  c.fill();

  // the well — stone ring, posts, little roof, bucket
  c.fillStyle = '#6d6a63';
  ellipse(c, 556, 648, 92, 26);
  c.fill();
  c.fillStyle = '#7e7a72';
  c.fillRect(470, 576, 172, 66);
  c.fillStyle = '#5b5850';
  for (let i = 0; i < 5; i++) c.fillRect(478 + i * 34, 582, 4, 54);
  c.fillStyle = '#8b8780';
  ellipse(c, 556, 578, 88, 20);
  c.fill();
  c.fillStyle = '#20262c';
  ellipse(c, 556, 578, 70, 14);
  c.fill();
  c.fillStyle = '#4c3a22';
  c.fillRect(478, 452, 14, 128);
  c.fillRect(620, 452, 14, 128);
  c.fillStyle = '#3a2c1a';
  c.beginPath();
  c.moveTo(462, 456);
  c.lineTo(556, 402);
  c.lineTo(650, 456);
  c.closePath();
  c.fill();
  c.strokeStyle = '#2c2c2c';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(556, 470);
  c.lineTo(556, 540);
  c.stroke();
  c.fillStyle = '#71563a';
  c.beginPath();
  c.moveTo(538, 540);
  c.lineTo(574, 540);
  c.lineTo(568, 572);
  c.lineTo(544, 572);
  c.closePath();
  c.fill();
  // the crank, mounted on the well's right post until taken
  if (!f.crankTaken) {
    c.save();
    c.translate(664, 518);
    c.rotate(-0.22);
    c.strokeStyle = f.crankOiled ? '#aeb9c2' : '#8b7d6b';
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-24, 24);
    c.lineTo(6, 24);
    c.lineTo(6, -8);
    c.lineTo(30, -8);
    c.stroke();
    c.fillStyle = '#6f4a26';
    rr(c, 24, -20, 12, 24, 6);
    c.fill();
    c.restore();
    if (f.crankOiled) {
      c.fillStyle = 'rgba(255,240,180,0.9)';
      ellipse(c, 690, 492, 3, 3);
      c.fill();
      ellipse(c, 652, 548, 2.4, 2.4);
      c.fill();
    }
  }

  // gull post and gull
  c.fillStyle = '#4c3a22';
  c.fillRect(762, 452, 16, 196);
  c.fillStyle = '#3a2c1a';
  ellipse(c, 770, 452, 20, 8);
  c.fill();
  drawGull(c, 770, 420, t);

  // the lighthouse
  const towerGrad = vgrad(c, 240, 660, [[0, '#8d8578'], [1, '#5f594f']]);
  c.fillStyle = towerGrad;
  c.beginPath();
  c.moveTo(972, 660);
  c.lineTo(1000, 268);
  c.lineTo(1136, 268);
  c.lineTo(1166, 660);
  c.closePath();
  c.fill();
  c.fillStyle = '#a03d2a';
  c.beginPath();
  c.moveTo(986, 470);
  c.lineTo(1152, 470);
  c.lineTo(1144, 392);
  c.lineTo(994, 392);
  c.closePath();
  c.fill();
  grain(c, 41, 160, 980, 280, 180, 380, 0.05);
  // gallery and lamp room (dark — that is the problem)
  c.fillStyle = '#33383e';
  c.fillRect(986, 238, 164, 14);
  c.fillStyle = '#20242a';
  rr(c, 1010, 148, 116, 92, 6);
  c.fill();
  c.fillStyle = '#3d4a56';
  rr(c, 1024, 162, 88, 64, 4);
  c.fill();
  c.fillStyle = '#141a20';
  c.beginPath();
  c.moveTo(998, 148);
  c.lineTo(1068, 104);
  c.lineTo(1138, 148);
  c.closePath();
  c.fill();
  // tower door — chained, or swung open
  if (!f.doorOpen) {
    c.fillStyle = '#2c2013';
    rr(c, 1040, 520, 100, 142, 6);
    c.fill();
    c.strokeStyle = '#191919';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(1044, 556);
    c.lineTo(1136, 620);
    c.moveTo(1044, 620);
    c.lineTo(1136, 556);
    c.stroke();
  } else {
    c.fillStyle = '#0c0a08';
    rr(c, 1040, 520, 100, 142, 6);
    c.fill();
    c.fillStyle = '#3a2a16';
    c.beginPath();
    c.moveTo(1140, 520);
    c.lineTo(1186, 540);
    c.lineTo(1186, 648);
    c.lineTo(1140, 662);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,184,77,0.20)';
    c.fillRect(1050, 530, 80, 120);
  }
  // winch beside the door
  c.fillStyle = '#4c3a22';
  c.fillRect(1176, 556, 12, 100);
  c.fillRect(1226, 556, 12, 100);
  c.fillStyle = '#6e6257';
  ellipse(c, 1207, 580, 30, 30);
  c.fill();
  c.fillStyle = '#3f382f';
  ellipse(c, 1207, 580, 16, 16);
  c.fill();
  c.fillStyle = '#22201c';
  c.fillRect(1199, 572, 16, 16);
  c.strokeStyle = '#191919';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(1180, 600);
  c.quadraticCurveTo(1130, 560, 1108, 566);
  c.stroke();
}

function paintLampRoom(c, s, t) {
  const f = s.flags;
  // iron walls, curved room
  c.fillStyle = vgrad(c, 0, H, [[0, '#3a4149'], [0.6, '#2b3038'], [1, '#1e2229']]);
  c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,0.35)';
  c.lineWidth = 3;
  for (let x = 106; x < W; x += 128) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, 660);
    c.stroke();
  }
  c.fillStyle = 'rgba(200,210,220,0.25)';
  for (let x = 128; x < W; x += 128) {
    for (let y = 60; y < 640; y += 120) {
      ellipse(c, x, y, 3, 3);
      c.fill();
    }
  }
  // floor grating
  c.fillStyle = '#24282f';
  c.fillRect(0, 660, W, 140);
  c.strokeStyle = 'rgba(0,0,0,0.5)';
  c.lineWidth = 2;
  for (let x = 0; x < W; x += 44) {
    c.beginPath();
    c.moveTo(x, 664);
    c.lineTo(x, 800);
    c.stroke();
  }
  for (let y = 686; y < 800; y += 30) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  }

  // the great lamp — pedestal, brass, lens
  const lampX = 800;
  const lampY = 392;
  if (f.lampLit) {
    // sweeping beams
    const ang = t / 2600;
    c.save();
    c.translate(lampX, lampY);
    for (const dir of [0, Math.PI]) {
      const a = ang + dir;
      const grad = c.createLinearGradient(0, 0, Math.cos(a) * 760, Math.sin(a) * 760);
      grad.addColorStop(0, 'rgba(255,214,120,0.34)');
      grad.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(a - 0.16) * 760, Math.sin(a - 0.16) * 760);
      c.lineTo(Math.cos(a + 0.16) * 760, Math.sin(a + 0.16) * 760);
      c.closePath();
      c.fill();
    }
    c.restore();
    const glow = c.createRadialGradient(lampX, lampY, 10, lampX, lampY, 330);
    glow.addColorStop(0, 'rgba(255,220,140,0.55)');
    glow.addColorStop(1, 'rgba(255,220,140,0)');
    c.fillStyle = glow;
    ellipse(c, lampX, lampY, 330, 330);
    c.fill();
  }
  c.fillStyle = '#4c4438';
  c.beginPath();
  c.moveTo(736, 664);
  c.lineTo(756, 540);
  c.lineTo(844, 540);
  c.lineTo(864, 664);
  c.closePath();
  c.fill();
  c.fillStyle = '#8a6d2f';
  c.fillRect(724, 528, 152, 16);
  // lens housing
  c.fillStyle = '#6e5626';
  rr(c, 700, 246, 200, 26, 8);
  c.fill();
  rr(c, 700, 512, 200, 26, 8);
  c.fill();
  c.fillRect(700, 246, 16, 292);
  c.fillRect(884, 246, 16, 292);
  // the lens itself
  const lens = c.createRadialGradient(lampX - 20, lampY - 30, 8, lampX, lampY, 120);
  if (f.lampLit) {
    lens.addColorStop(0, '#fff6d8');
    lens.addColorStop(0.5, '#ffd76e');
    lens.addColorStop(1, '#c07f2a');
  } else {
    lens.addColorStop(0, '#5a6a72');
    lens.addColorStop(0.6, '#39454d');
    lens.addColorStop(1, '#232b31');
  }
  c.fillStyle = lens;
  rr(c, 720, 262, 160, 260, 18);
  c.fill();
  c.strokeStyle = 'rgba(20,16,8,0.55)';
  c.lineWidth = 4;
  for (let i = 1; i < 4; i++) {
    c.beginPath();
    c.moveTo(720 + i * 40, 266);
    c.lineTo(720 + i * 40, 518);
    c.stroke();
  }
  if (!f.lampLit) {
    c.fillStyle = 'rgba(210,225,235,0.20)';
    c.beginPath();
    c.moveTo(736, 500);
    c.lineTo(792, 278);
    c.lineTo(824, 278);
    c.lineTo(768, 500);
    c.closePath();
    c.fill();
  }

  // arched window — shutters shut, or open on the sea and a small far light
  c.fillStyle = '#191d23';
  c.beginPath();
  c.moveTo(300, 470);
  c.lineTo(300, 260);
  c.quadraticCurveTo(300, 140, 430, 140);
  c.quadraticCurveTo(560, 140, 560, 260);
  c.lineTo(560, 470);
  c.closePath();
  c.fill();
  if (f.windowOpen) {
    const sea = vgrad(c, 150, 470, [[0, '#122740'], [0.55, '#1d3c5c'], [1, '#0f2036']]);
    c.fillStyle = sea;
    c.beginPath();
    c.moveTo(312, 462);
    c.lineTo(312, 262);
    c.quadraticCurveTo(312, 152, 430, 152);
    c.quadraticCurveTo(548, 152, 548, 262);
    c.lineTo(548, 462);
    c.closePath();
    c.fill();
    c.fillStyle = '#e9eef2';
    for (const st of STARS.slice(30, 52)) {
      c.fillRect(318 + (st.x % 220), 160 + (st.y % 120), 2, 2);
    }
    // the Petrel: a hull, a mast, one pale light
    c.fillStyle = '#0a1420';
    c.beginPath();
    c.moveTo(392, 402);
    c.lineTo(478, 402);
    c.lineTo(464, 420);
    c.lineTo(404, 420);
    c.closePath();
    c.fill();
    c.fillRect(430, 348, 4, 54);
    c.fillStyle = '#ffe9a8';
    ellipse(c, 432, 342, 5, 5);
    c.fill();
    const halo = c.createRadialGradient(432, 342, 1, 432, 342, 26);
    halo.addColorStop(0, 'rgba(255,233,168,0.8)');
    halo.addColorStop(1, 'rgba(255,233,168,0)');
    c.fillStyle = halo;
    ellipse(c, 432, 342, 26, 26);
    c.fill();
    // swung shutters
    c.fillStyle = '#4c3a22';
    c.beginPath();
    c.moveTo(300, 470);
    c.lineTo(252, 440);
    c.lineTo(252, 220);
    c.lineTo(300, 190);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(560, 470);
    c.lineTo(608, 440);
    c.lineTo(608, 220);
    c.lineTo(560, 190);
    c.closePath();
    c.fill();
  } else {
    c.fillStyle = '#54402a';
    c.beginPath();
    c.moveTo(312, 462);
    c.lineTo(312, 262);
    c.quadraticCurveTo(312, 152, 424, 152);
    c.lineTo(424, 462);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(436, 462);
    c.lineTo(436, 152);
    c.quadraticCurveTo(548, 152, 548, 262);
    c.lineTo(548, 462);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.3)';
    c.lineWidth = 3;
    for (const y of [240, 320, 400]) {
      c.beginPath();
      c.moveTo(316, y);
      c.lineTo(420, y);
      c.moveTo(440, y);
      c.lineTo(544, y);
      c.stroke();
    }
    c.fillStyle = '#c9a227';
    ellipse(c, 430, 330, 7, 7);
    c.fill();
  }

  // hatch door back down
  c.fillStyle = '#15181d';
  rr(c, 1050, 486, 128, 178, 6);
  c.fill();
  c.fillStyle = '#232830';
  rr(c, 1062, 498, 104, 154, 4);
  c.fill();
  c.strokeStyle = '#0c0e11';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(1062, 550);
  c.lineTo(1166, 550);
  c.moveTo(1062, 602);
  c.lineTo(1166, 602);
  c.stroke();
  c.fillStyle = '#8a939c';
  ellipse(c, 1082, 578, 6, 6);
  c.fill();
}

export function paintScene(c, s, t) {
  if (s.scene === 'cottage') paintCottage(c, s, t);
  else if (s.scene === 'yard') paintYard(c, s, t);
  else paintLampRoom(c, s, t);
  // gentle vignette over everything
  const v = c.createRadialGradient(640, 380, 320, 640, 400, 900);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.34)');
  c.fillStyle = v;
  c.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- ending card

export function paintEnding(c, s, timeText) {
  c.fillStyle = 'rgba(6,10,18,0.72)';
  c.fillRect(0, 0, W, H);
  c.fillStyle = '#f3e9d2';
  rr(c, 340, 216, 600, 368, 14);
  c.fill();
  c.strokeStyle = '#b3402e';
  c.lineWidth = 4;
  rr(c, 356, 232, 568, 336, 10);
  c.stroke();
  c.fillStyle = '#31435c';
  c.textAlign = 'center';
  c.font = '700 52px Georgia, serif';
  c.fillText('The Light Is Lit', 640, 330);
  c.fillStyle = '#4c4438';
  c.font = '24px Georgia, serif';
  c.fillText('The Petrel rounds the point with the mail aboard,', 640, 396);
  c.fillText('steering by Gull Rock\u2019s lamp — lit by Wren,', 640, 432);
  c.fillText('apprentice keeper, before the dawn.', 640, 468);
  c.fillStyle = '#8a5a20';
  c.font = '700 26px Georgia, serif';
  c.fillText(`Time: ${timeText}   ·   Clicks: ${s.clicks}`, 640, 522);
  c.fillStyle = '#7d7466';
  c.font = '18px Georgia, serif';
  c.fillText('Click anywhere to keep the light again', 640, 556);
  c.textAlign = 'left';
}
