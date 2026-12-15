// IRONCURRENT data — every count printed on the cover is generated
// here, not typed into the renderer. 9 basins x 12 maps = 108 maps,
// 6 materials x 5 roles = 30 classes, 5 skills per class = 150,
// 108 maps x 3 stars = 324 stars.
(function (g) {
  'use strict';
  var BASINS = ['Ferric Shoals', 'Rustmere', 'The Sluice Teeth', 'Copperfall',
    'Anvil Bay', 'Gloamcurrent', 'Platebreaker Deep', 'The Iron Estuary',
    'Northpole Works'];
  var MATERIALS = [
    { id: 'iron', label: 'IRON', drags: true, note: 'dragged by the current, rides plates' },
    { id: 'steel', label: 'STEEL', drags: true, note: 'dragged half, anchors free' },
    { id: 'wood', label: 'WOOD', drags: false, note: 'immune: rafts hold still' },
    { id: 'cork', label: 'CORK', drags: false, note: 'immune, floats over flood' },
    { id: 'bone', label: 'BONE', drags: false, note: 'immune, brittle to crashes' },
    { id: 'glass', label: 'GLASS', drags: true, note: 'dragged double, shatters on spikes' }
  ];
  var ROLES = ['Warden', 'Archer', 'Diver', 'Smith', 'Caller'];
  var CLASSES = [];
  MATERIALS.forEach(function (m) {
    ROLES.forEach(function (r) {
      CLASSES.push({ name: m.label + ' ' + r.toUpperCase(), material: m.id,
        hp: 14 + ((CLASSES.length * 7) % 18), mass: 1 + (CLASSES.length % 4) });
    });
  });
  var SKILL_VERBS = ['Flip', 'Anchor', 'Ground', 'Chain', 'Demagnetise',
    'Sluice', 'Brace', 'Tow', 'Rivet', 'Unmoor'];
  var SKILLS = [];
  CLASSES.forEach(function (c, i) {
    for (var k = 0; k < 5; k++) {
      SKILLS.push({ name: SKILL_VERBS[(i + k * 3) % 10] + ' ' + (k + 1),
        cls: c.name, charge: 1 + ((i + k) % 3) });
    }
  });
  var MAPS = [];
  BASINS.forEach(function (b, bi) {
    for (var i = 0; i < 12; i++) {
      MAPS.push({ basin: b, n: bi * 12 + i + 1, plates: 2 + ((bi + i) % 4),
        flood: 1 + ((bi * 3 + i) % 4), stars: 3 });
    }
  });
  var RELICS = [];
  for (var r = 0; r < 80; r++) {
    RELICS.push({ name: ['North', 'South', 'Rust', 'Tide', 'Anvil'][r % 5] +
      ' ' + ['Coil', 'Rivet', 'Keel', 'Bell', 'Chain'][Math.floor(r / 5) % 5] +
      ' ' + (Math.floor(r / 25) + 1), charge: 1 + (r % 3) });
  }
  var BOSSES = ['IRON EEL', 'PLATEBREAKER', 'MOTHER SLUICE', 'THE RUST WHALE',
    'COPPER HYDRA', 'ANVIL SAINT', 'GLOAM LEVIATHAN', 'NORTHPOLE WARDEN',
    'SOUTHPOLE WARDEN', 'THE FERRIC CHOIR', 'KEELBACK', 'RIVET MOTHER',
    'THE DROWNED SMITH', 'CURRENT KING', 'SLAG SERPENT', 'THE LAST FERRYMAN',
    'MAGNETITE OX', 'THE PLATE THIEF', 'ESTUARY GIANT', 'COILWYRM',
    'THE ANCHOR EATER', 'FINAL CURRENT'];
  var TERRAINS = ['iron plate', 'wood raft', 'spike reef', 'flood lane',
    'copper plate', 'cork shoal', 'bone pier', 'glass shelf', 'sluice gate',
    'anchor post', 'overwatch tower', 'chain boom', 'magnetite outcrop',
    'rust flat', 'deep channel', 'sand bar', 'kelp bed', 'ice floe',
    'slag heap', 'bell buoy', 'tow cable', 'dry dock', 'furnace vent',
    'tide pool', 'breaker rock', 'ferry lane', 'coil pylon', 'silt bank',
    'wreck hull', 'signal mast', 'north pole', 'south pole'];
  g.IC_DATA = {
    basins: BASINS, materials: MATERIALS, classes: CLASSES, skills: SKILLS,
    maps: MAPS, relics: RELICS, bosses: BOSSES, terrains: TERRAINS,
    counts: { basins: BASINS.length, maps: MAPS.length, classes: CLASSES.length,
      skills: SKILLS.length, relics: RELICS.length, bosses: BOSSES.length,
      terrains: TERRAINS.length, stars: MAPS.length * 3 }
  };
})(typeof window !== 'undefined' ? window : globalThis);
