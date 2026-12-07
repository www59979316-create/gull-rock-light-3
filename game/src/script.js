// Gull Rock Light — every word the game says, in one place.
// Lines are { who, text }; who is 'Tomas', 'Wren', 'Gull' or '' for narration.

export const INTRO = [
  { who: '', text: 'Third night running, the great lamp of Gull Rock has stood dark.' },
  { who: '', text: 'At dawn the mail ship Petrel rounds the point — and the point has teeth. Somebody has to light that lamp.' },
  { who: '', text: 'That somebody is Wren: keeper\u2019s apprentice, age seventeen, currently the only pair of legs on the rock that works.' },
];

export const LETTER = [
  { who: '', text: 'The letter is from Harbourmaster Cobb, in a hand like a fence in a gale:' },
  { who: 'Letter', text: '\u201CWren — Tomas is poorly, and word is the light\u2019s been dark two nights, now three. The Petrel sails on the dawn tide with the mail and half the winter\u2019s medicine aboard.\u201D' },
  { who: 'Letter', text: '\u201CShe steers by your lamp, the way she has forty years. Light it before first grey, or answer for the quiet afterwards. — E. Cobb\u201D' },
  { who: '', text: 'No pressure, then.' },
];

export function tomasFirstTalk(f) {
  const lines = [
    { who: 'Tomas', text: 'Easy, Wren. The fever\u2019s got my legs for the night. It has not got my wits, whatever the gull says.' },
  ];
  if (f.letterRead) {
    lines.push({ who: 'Tomas', text: 'You\u2019ve read Cobb\u2019s letter, then. Dawn, and the Petrel. No lamp, no ship — it\u2019s as plain as print.' });
  } else {
    lines.push({ who: 'Tomas', text: 'There\u2019s a letter from the harbour folk in your satchel. Read it first, so you know what the night\u2019s asking.' });
  }
  if (f.hasFlask) {
    lines.push({ who: 'Tomas', text: 'You\u2019ve the oil already — good hands. Mind the crank on the well, though. Rust\u2019s had three nights at it, same as me.' });
  } else {
    lines.push({ who: 'Tomas', text: 'Lamp oil\u2019s in the cabinet, locked since October. Brass key\u2019s in your satchel. Mind it doesn\u2019t bite; it\u2019s older than you and twice as proud.' });
  }
  lines.push({ who: 'Tomas', text: 'And take my striker. Forty years that striker\u2019s never failed me — I\u2019ll want it back with a story on it.' });
  lines.push({ who: 'Wren', text: 'Oil the crank, wind the door, climb, and strike her true.' });
  lines.push({ who: 'Tomas', text: 'That\u2019s the whole of it. I\u2019ll keep the stove warm for your breakfast.' });
  return lines;
}

export function tomasAgain(f) {
  if (f.doorOpen) {
    return [
      { who: 'Tomas', text: 'Door\u2019s open and the stairs are steep and the lamp\u2019s waiting, Wren. Chin up. Climb.' },
      { who: 'Tomas', text: 'Open the lamp-room shutters first and look for her light. Then give her yours.' },
    ];
  }
  if (f.crankTaken) {
    return [{ who: 'Tomas', text: 'You\u2019ve the crank! Socket it in the winch by the tower door and put your back in it. The chain does the rest.' }];
  }
  if (f.crankOiled) {
    return [{ who: 'Tomas', text: 'Crank\u2019s oiled and willing — take it up before the gull claims it for a perch.' }];
  }
  if (f.hasFlask) {
    return [{ who: 'Tomas', text: 'Oil first, Wren. Rust never argues with oil, and neither do I, at my age.' }];
  }
  return [{ who: 'Tomas', text: 'Cabinet, key, oil. In that order — like your alphabet, the time I taught you on this very rug.' }];
}

const GULL_LINES = [
  'Kree! Nice satchel. Shame if something were to… nest in it.',
  'I\u2019ve seen the Petrel\u2019s light. Far off. Getting nearer. Just saying.',
  'Three nights dark. The fish are talking about you. I defend you. Mostly.',
  'If the lamp stays dark, I\u2019m moving to the mainland. I mean it this time.',
];

export function gullLine(state) {
  const f = state.flags;
  if (f.doorOpen) return 'Door\u2019s open. As the rock\u2019s only other resident, I call that an invitation.';
  if (f.crankOiled) return 'Oil. On my rock. Standards are slipping — gloriously.';
  if (f.crankTried) return 'Heard the crank say no. It says that to everyone. Even me. Especially me.';
  const line = GULL_LINES[state.gullTalks % GULL_LINES.length];
  return line;
}

export const TEXT = {
  cabinetLocked: 'Locked. The keyhole is small, round, and entirely smug.',
  cabinetUnlock: 'The brass key turns like it was oiled yesterday. The cabinet swings open on a hinge that sings.',
  cabinetEmpty: 'Dust, string, and a tin of screws. Nothing else the night needs.',
  cabinetFlask: 'Dust, string, a tin of screws \u2014 and the oil flask, full and waiting. That, the night needs.',
  flaskTake: 'A flask of lamp oil, full to the cork and heavy as a promise.',
  stove: 'The stove ticks with heat. Tomas\u2019s soup minds itself and smells of leeks and patience.',
  candle: 'One candle, doing the work of a great lamp, badly, and without complaint.',
  wellLook: 'The well is older than the lighthouse and twice as patient. Its crank, though, has opinions.',
  crankStuck: 'The crank won\u2019t budge — rust has welded it fast to the well-head. It doesn\u2019t need muscle. It needs oil.',
  crankOil: 'Oil sighs down into the rust. Somewhere inside the iron, something small and hopeful creaks.',
  crankTake: 'The crank comes away heavy and cold. One well crank, acquired.',
  crankGone: 'The well-head wears a rusty ring where the crank used to sit, like a tan line.',
  winchEmpty: 'A winch drum, a hanging chain, and one square empty socket. It wants its crank.',
  winchDone: 'The winch rests, chain gone slack, its work well done. The tower door stands open on the dark.',
  winchTurn: 'The winch takes the crank. You lean on it — links groan, the chain draws taut — and the tower door swings wide on the dark.',
  doorChained: 'The tower door is chained fast. The winch beside it does the opening, for those with a crank.',
  sea: 'The sea keeps its own counsel. Somewhere out there the Petrel is steering by a light that isn\u2019t lit. Yet.',
  windowShut: 'Oak shutters, swollen with salt. They keep the weather out and the view in.',
  windowOpen: 'You haul the shutters wide. Salt wind, gull-smell — and there, on the black water: a pale, patient light. The Petrel, right on her hour.',
  lampCold: 'The great lens, cold as a cathedral window. Forty years of light asleep in the glass. It wants one true spark.',
  lampShutters: 'Not behind shut oak. Tomas said it plain: shutters first, so she can see the light the moment it catches.',
  lampStrike: 'Steel kisses flint. The wick catches — blooms — and Gull Rock LIGHTS.',
  doesntWork: 'That pairing helps nobody, least of all the Petrel.',
  keyOnWhat: 'The key is for the cabinet. Brass has a long memory and a short list.',
};

// Wrong pairings common enough to earn their own refusal, keyed 'item:hotspot'.
// Anything not listed here falls back to TEXT.doesntWork (or keyOnWhat).
export const WRONG_COMBOS = {
  'striker:well': 'Strike a spark over the well and all you\u2019ll light is the dark down there. It keeps.',
  'flask:lamp': 'Pour oil on the great lens and you\u2019ll only polish the dark. She wants a spark, not a soaking.',
  'crank:towerDoor': 'The crank doesn\u2019t argue with doors. It argues with winches \u2014 and there\u2019s one waiting beside it.',
  'key:towerDoor': 'The brass key turns its nose up. Tower doors answer to chains and winches, not keys.',
  'flask:stove': 'Oil on the stove would light the cottage, not the lamp. Tomas would have words. Several.',
  'striker:crank': 'Spark the crank and you\u2019ll have a warm crank and a cold lamp. It wants oil, not fire.',
};
