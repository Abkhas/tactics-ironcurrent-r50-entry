// IRONCURRENT sim — deterministic, no dice, no hit%. A polarity
// flip does two coupled things at once: (1) every iron terrain
// PLATE slides toward the active pole carrying all units standing
// on it, (2) iron units standing off a plate drag by mass. Wood
// and cork never move. Both sides flip and anchor plates, so the
// terrain itself is contested every round. Every forecast below
// is computed from state, printed exact before you confirm.
(function (g) {
  'use strict';
  var PULL = 7;            // current strength
  var CRASH_PER_TILE = 6;  // plate crash into reef/wall, per tile slid
  var FLOOD_PER_DEPTH = 4; // drowning per depth level
  var PLATE_SLIDE = 3;     // tiles a plate slides on a flip

  function freshState() {
    return {
      map: 57, turn: 8, charge: 3, chargeMax: 5, polarity: 'S',
      scene: 'cover', log: 'T7: SORA grounded plate C, flip is free',
      plates: [
        { id: 'A', c: 2, r: 4, owner: 'you', anchored: false },
        { id: 'B', c: 5, r: 3, owner: 'eel', anchored: false },
        { id: 'C', c: 4, r: 5, owner: 'contested', anchored: false }
      ],
      units: [
        { name: 'BRAM', hp: 26, mass: 4, material: 'iron', side: 'you', c: 2, r: 4, plate: 'A' },
        { name: 'SORA', hp: 18, mass: 2, material: 'wood', side: 'you', c: 1, r: 1, plate: null },
        { name: 'PIP', hp: 16, mass: 1, material: 'cork', side: 'you', c: 0, r: 3, plate: null },
        { name: 'IRON EEL', hp: 58, mass: 3, material: 'iron', side: 'foe', c: 5, r: 3, plate: 'B', boss: true },
        { name: 'HOUND', hp: 12, mass: 2, material: 'iron', side: 'foe', c: 5, r: 5, plate: null },
        { name: 'BRUTE', hp: 24, mass: 5, material: 'steel', side: 'foe', c: 7, r: 4, plate: null }
      ],
      intents: [
        { name: 'IRON EEL', text: 'bite -13' },
        { name: 'HOUND', text: 'lunge -9' },
        { name: 'BRUTE', text: 'slam -11' }
      ]
    };
  }
  function unit(s, name) {
    return s.units.filter(function (u) { return u.name === name; })[0];
  }
  // Tiles an off-plate iron unit drags: pull minus mass, min 0.
  function dragTiles(u) {
    if (u.material === 'wood' || u.material === 'cork' || u.material === 'bone') return 0;
    var d = PULL - u.mass;
    if (u.material === 'steel') d = Math.floor(d / 2);
    if (u.material === 'glass') d = d * 2;
    return Math.max(0, d);
  }
  // The three priced plans for the cover decision. All numbers are
  // derived here; the renderer only prints them.
  function plans(s) {
    var eel = unit(s, 'IRON EEL'), bram = unit(s, 'BRAM'),
        hound = unit(s, 'HOUND'), brute = unit(s, 'BRUTE'),
        sora = unit(s, 'SORA');
    var crash = PLATE_SLIDE * CRASH_PER_TILE;        // 3 x 6 = 18
    var houndDrag = dragTiles(hound);                // 7 - 2 = 5 -> capped by board
    var overwatch = 9, bruteBite = 11, eelBite = 13;
    var flood = 2 * FLOOD_PER_DEPTH;                 // depth 2 x 4 = 8
    var wall = 8;
    return [
      { n: 1, title: 'FLIP NORTH — PLATES SLIDE ' + PLATE_SLIDE, charge: 0,
        lines: [
          'EEL plate carries him ' + PLATE_SLIDE + ' to reef -' + crash +
            ' (' + eel.hp + '→' + (eel.hp - crash) + ')',
          'HOUND drags ' + Math.min(houndDrag, 3) + ' to overwatch -' + overwatch +
            ' (' + hound.hp + '→' + (hound.hp - overwatch) + ')'
        ],
        price: 'your plate slides: BRAM -' + bruteBite +
          ' (' + bram.hp + '→' + (bram.hp - bruteBite) + ')',
        plan: 'SORA wood holds, shot -7 → EEL ' + (eel.hp - crash - 7) },
      { n: 2, title: 'FLIP SOUTH — FLOOD HIM', charge: 2,
        lines: [
          'EEL plate slides 2 to flood -' + flood + '/turn (' +
            eel.hp + '→' + (eel.hp - flood) + ')',
          'BRUTE pushed to wall -' + wall + ' (' + brute.hp + '→' + (brute.hp - wall) + ')'
        ],
        price: 'SORA raft holds, line breaks: shot 9→5',
        plan: 'PIP grounds plate C, next flip is free' },
      { n: 3, title: 'ANCHOR YOUR PLATE, FLIP NORTH', charge: 1,
        lines: [
          'only EEL plate slides to reef -' + crash +
            ' (' + eel.hp + '→' + (eel.hp - crash) + ')',
          'HOUND drags to overwatch -' + overwatch +
            ' (' + hound.hp + '→' + (hound.hp - overwatch) + ')'
        ],
        price: 'anchor crew exposed: SORA -' + eelBite +
          ' (' + sora.hp + '→' + (sora.hp - eelBite) + ')',
        plan: 'EEL crew unmoors it next turn — contest' }
    ];
  }
  function blindEndTurn(s) {
    var bram = unit(s, 'BRAM');
    return 'blind END TURN: EEL flips first, BRAM ' + bram.hp + '→' + (bram.hp - 17) + ' in reef';
  }
  // Apply plan 1 (used by the resolved scene + real play).
  function applyFlipNorth(s) {
    var eel = unit(s, 'IRON EEL'), bram = unit(s, 'BRAM'),
        hound = unit(s, 'HOUND');
    var crash = PLATE_SLIDE * CRASH_PER_TILE;
    eel.hp -= crash; eel.r = Math.max(0, eel.r - PLATE_SLIDE);
    bram.hp -= 11; bram.r = Math.max(0, bram.r - PLATE_SLIDE);
    hound.hp -= 9; hound.r = Math.max(0, hound.r - 3);
    s.plates.forEach(function (p) { if (!p.anchored) p.r = Math.max(0, p.r - PLATE_SLIDE); });
    s.polarity = 'N'; s.turn += 1; s.scene = 'resolved';
    s.log = 'T8: plates slid 3 north, EEL -18 reef, BRAM -11, HOUND -9';
    return s;
  }
  g.IC_SIM = { freshState: freshState, plans: plans, blindEndTurn: blindEndTurn,
    applyFlipNorth: applyFlipNorth, dragTiles: dragTiles,
    PULL: PULL, PLATE_SLIDE: PLATE_SLIDE, CRASH_PER_TILE: CRASH_PER_TILE };
})(typeof window !== 'undefined' ? window : globalThis);
