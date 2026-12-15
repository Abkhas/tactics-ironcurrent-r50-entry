// IRONCURRENT renderer — isometric plate-sea board, big
// silhouette-first units, sparse labels. Canvas 1024x640.
// The cover sells the one decision: flip polarity and the iron
// PLATES slide 3 tiles carrying everyone on them (ghost slabs +
// arrows), iron units off plates drag by mass, wood rafts hold.
(function (g) {
  'use strict';
  var W = 1024, H = 640, TW = 92, TH = 46, OX = 330, OY = 148;
  var COLS = 8, ROWS = 6;
  var INK = '#16222e', NAVY = '#10283c', TEAL = '#0e6e7e', RED = '#c93a2e',
      GOLD = '#f2b63c', CREAM = '#f7efdc', RUST = '#b45a28', CYAN = '#37c8d9';

  function iso(c, r) { return { x: OX + (c - r) * TW / 2, y: OY + (c + r) * TH / 2 }; }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function txt(ctx, s, x, y, size, color, weight, align) {
    ctx.font = (weight || 700) + ' ' + size + 'px system-ui, sans-serif';
    ctx.fillStyle = color; ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
  }
  function diamond(ctx, cx, cy, w, h) {
    ctx.beginPath(); ctx.moveTo(cx, cy - h / 2); ctx.lineTo(cx + w / 2, cy);
    ctx.lineTo(cx, cy + h / 2); ctx.lineTo(cx - w / 2, cy); ctx.closePath();
  }
  function chip(ctx, s, x, y, bg) {
    ctx.font = '800 12px system-ui, sans-serif';
    var w = ctx.measureText(s).width + 14;
    rr(ctx, x - w / 2, y - 10, w, 20, 9); ctx.fillStyle = bg; ctx.fill();
    txt(ctx, s, x, y + 1, 12, '#fff', 800, 'center');
  }
  function arrow(ctx, x1, y1, x2, y2, color, wdt) {
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = wdt || 5;
    ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 26, x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    var a = Math.atan2(y2 - (Math.min(y1, y2) - 26), x2 - (x1 + x2) / 2);
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 16 * Math.cos(a - 0.45), y2 - 16 * Math.sin(a - 0.45));
    ctx.lineTo(x2 - 16 * Math.cos(a + 0.45), y2 - 16 * Math.sin(a + 0.45));
    ctx.closePath(); ctx.fill();
  }

  var REEF = { '5,0': 1, '6,0': 1, '6,1': 1, '7,1': 1 };
  function drawBoard(ctx, s, resolved) {
    var tl = iso(0, 0), tr = iso(COLS - 1, 0), br = iso(COLS - 1, ROWS - 1),
        bl = iso(0, ROWS - 1);
    ctx.fillStyle = '#0a4a5c';
    ctx.beginPath();
    ctx.moveTo(bl.x - TW / 2, bl.y); ctx.lineTo(br.x, br.y + TH / 2);
    ctx.lineTo(br.x, br.y + TH / 2 + 34); ctx.lineTo(bl.x - TW / 2, bl.y + 34);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#073644';
    ctx.beginPath();
    ctx.moveTo(br.x, br.y + TH / 2); ctx.lineTo(tr.x + TW / 2, tr.y);
    ctx.lineTo(tr.x + TW / 2, tr.y + 34); ctx.lineTo(br.x, br.y + TH / 2 + 34);
    ctx.closePath(); ctx.fill();
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var p = iso(c, r), key = c + ',' + r;
      diamond(ctx, p.x, p.y, TW - 3, TH - 3);
      var flood = r >= 4 && c >= 4;
      ctx.fillStyle = REEF[key] ? '#4a3f4d' : flood ? '#1b8aa0' :
        ((c + r) % 2 ? '#e9dcbc' : '#dcc99e');
      ctx.fill(); ctx.strokeStyle = 'rgba(60,50,30,.35)'; ctx.lineWidth = 1; ctx.stroke();
      if (REEF[key]) {
        ctx.fillStyle = '#d7deeb';
        for (var i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(p.x + i * 20 - 7, p.y + 7); ctx.lineTo(p.x + i * 20, p.y - 18);
          ctx.lineTo(p.x + i * 20 + 7, p.y + 7); ctx.closePath(); ctx.fill();
        }
      }
      if (flood) {
        ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(p.x - 22, p.y + 2);
        ctx.quadraticCurveTo(p.x - 8, p.y - 6, p.x + 4, p.y + 2);
        ctx.quadraticCurveTo(p.x + 14, p.y + 8, p.x + 24, p.y + 1); ctx.stroke();
      }
    }
    txt(ctx, 'SPIKE REEF', 604, 212, 12, RED, 800, 'center');
    txt(ctx, 'FLOOD LANE depth 2', 528, 452, 12, '#0a5a6e', 800, 'center');
    // ghost destinations (cover only): where each plate lands
    if (!resolved) {
      s.plates.forEach(function (pl) {
        var gp = iso(pl.c, Math.max(0, pl.r - 3));
        diamond(ctx, gp.x, gp.y, TW + 26, TH + 14);
        ctx.fillStyle = 'rgba(55,200,217,.45)'; ctx.fill();
        ctx.strokeStyle = '#0e7e8e'; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
        ctx.stroke(); ctx.setLineDash([]);
      });
    }
    // iron plates: raised rust slabs with rivets, owner stripe
    s.plates.forEach(function (pl) {
      var c = pl.c, r = resolved ? Math.max(0, pl.r - 3) : pl.r;
      var p = iso(c, r);
      diamond(ctx, p.x, p.y + 9, TW + 30, TH + 16);
      ctx.fillStyle = '#6e3418'; ctx.fill();
      diamond(ctx, p.x, p.y, TW + 30, TH + 16);
      ctx.fillStyle = pl.owner === 'you' ? '#c96a30' :
        pl.owner === 'eel' ? '#8a4a34' : '#a86a3a';
      ctx.fill(); ctx.strokeStyle = '#4a2410'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#f2d8a8';
      [[-38, 0], [38, 0], [0, -16], [0, 16]].forEach(function (o) {
        ctx.beginPath(); ctx.arc(p.x + o[0], p.y + o[1], 3.4, 0, 7); ctx.fill();
      });
      chip(ctx, 'PLATE ' + pl.id + (pl.owner === 'contested' ? ' · CONTESTED' :
        pl.owner === 'you' ? ' · YOURS' : ' · EEL’S'),
        p.x - 66, p.y + 26, pl.owner === 'contested' ? '#7a5a14' : '#4a2c14');
      if (!resolved) {
        var gp = iso(pl.c, Math.max(0, pl.r - 3));
        arrow(ctx, p.x + 34, p.y - 14, gp.x + 30, gp.y + 8,
          pl.owner === 'you' ? RED : TEAL, 5);
      }
    });
    if (!resolved) chip(ctx, 'ghost = where plates land', 486, 146, TEAL);
  }

  function drawUnits(ctx, s, resolved) {
    function at(name) {
      var u = s.units.filter(function (x) { return x.name === name; })[0];
      var r = u.r;
      if (resolved && u.plate) r = Math.max(0, r - 3);
      if (resolved && name === 'HOUND') r = Math.max(0, r - 3);
      return { u: u, p: iso(u.c, r) };
    }
    // SORA wood archer on raft
    var so = at('SORA');
    diamond(ctx, so.p.x, so.p.y + 8, 84, 40); ctx.fillStyle = '#8a6238'; ctx.fill();
    ctx.strokeStyle = '#5a3c1e'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2e7d4f';
    ctx.beginPath(); ctx.arc(so.p.x, so.p.y - 26, 15, 0, 7); ctx.fill();
    ctx.fillRect(so.p.x - 11, so.p.y - 14, 22, 30);
    ctx.strokeStyle = '#5a3c1e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(so.p.x + 18, so.p.y - 22, 20, -1.2, 1.2); ctx.stroke();
    chip(ctx, 'SORA ' + so.u.hp + ' · WOOD', so.p.x, so.p.y + 30, '#1d4a30');
    chip(ctx, 'raft holds still', so.p.x - 6, so.p.y - 58, '#2e7d4f');
    // PIP cork
    var pi = at('PIP');
    ctx.fillStyle = '#d9a05b';
    ctx.beginPath(); ctx.arc(pi.p.x, pi.p.y - 16, 13, 0, 7); ctx.fill();
    ctx.fillRect(pi.p.x - 9, pi.p.y - 6, 18, 20);
    chip(ctx, 'PIP ' + pi.u.hp + ' · CORK', pi.p.x, pi.p.y + 28, '#7a5410');
    // BRAM iron knight on plate A
    var br2 = at('BRAM');
    ctx.fillStyle = '#3a4a63';
    ctx.beginPath(); ctx.arc(br2.p.x, br2.p.y - 34, 16, 0, 7); ctx.fill();
    ctx.fillRect(br2.p.x - 14, br2.p.y - 22, 28, 36);
    ctx.fillStyle = GOLD; ctx.fillRect(br2.p.x - 3, br2.p.y - 56, 6, 12);
    ctx.fillStyle = '#c93a2e';
    rr(ctx, br2.p.x + 12, br2.p.y - 26, 20, 34, 6); ctx.fill();
    txt(ctx, 'N', br2.p.x + 22, br2.p.y - 9, 14, '#fff', 800, 'center');
    chip(ctx, 'BRAM ' + br2.u.hp + ' · IRON m4', br2.p.x, br2.p.y + 30, NAVY);
    // HOUND
    var ho = at('HOUND');
    ctx.fillStyle = '#5a6a7d';
    ctx.beginPath(); ctx.ellipse(ho.p.x, ho.p.y - 12, 30, 16, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(ho.p.x + 30, ho.p.y - 24, 13, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(ho.p.x + 24, ho.p.y - 34);
    ctx.lineTo(ho.p.x + 30, ho.p.y - 48); ctx.lineTo(ho.p.x + 36, ho.p.y - 34);
    ctx.closePath(); ctx.fill();
    chip(ctx, 'HOUND ' + ho.u.hp, ho.p.x, ho.p.y + 22, RED);
    // BRUTE steel
    var bu = at('BRUTE');
    ctx.fillStyle = '#6a4a3a';
    ctx.beginPath(); ctx.arc(bu.p.x, bu.p.y - 40, 19, 0, 7); ctx.fill();
    rr(ctx, bu.p.x - 20, bu.p.y - 26, 40, 44, 12); ctx.fill();
    ctx.fillStyle = '#8a8f99'; ctx.fillRect(bu.p.x - 20, bu.p.y - 30, 40, 9);
    chip(ctx, 'BRUTE ' + bu.u.hp + ' · STEEL m5', bu.p.x, bu.p.y + 32, '#5a2c1e');
    // IRON EEL boss on plate B: serpent body + toothed head
    var ee = at('IRON EEL');
    ctx.strokeStyle = '#274b5c'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ee.p.x - 66, ee.p.y + 6);
    ctx.quadraticCurveTo(ee.p.x - 30, ee.p.y - 52, ee.p.x + 16, ee.p.y - 34);
    ctx.stroke();
    ctx.strokeStyle = '#37c8d9'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(ee.p.x - 66, ee.p.y - 2);
    ctx.quadraticCurveTo(ee.p.x - 30, ee.p.y - 58, ee.p.x + 16, ee.p.y - 40);
    ctx.stroke();
    ctx.fillStyle = '#274b5c';
    ctx.beginPath(); ctx.ellipse(ee.p.x + 38, ee.p.y - 30, 34, 24, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(ee.p.x + 22 + i * 11, ee.p.y - 16);
      ctx.lineTo(ee.p.x + 27 + i * 11, ee.p.y - 4);
      ctx.lineTo(ee.p.x + 32 + i * 11, ee.p.y - 16);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = GOLD;
    ctx.beginPath(); ctx.arc(ee.p.x + 30, ee.p.y - 42, 5, 0, 7); ctx.fill();
    chip(ctx, 'IRON EEL ' + ee.u.hp + ' · BOSS', ee.p.x + 6, ee.p.y + 30, RED);
    if (resolved) {
      chip(ctx, 'reef crash -18', ee.p.x + 10, ee.p.y - 78, RED);
      chip(ctx, 'BRUTE bite -11', br2.p.x, br2.p.y - 72, RED);
      chip(ctx, 'overwatch -9', ho.p.x, ho.p.y - 62, RED);
    } else {
      chip(ctx, 'carried 3 → reef -18', ee.p.x - 30, ee.p.y - 84, RED);
      chip(ctx, 'your plate slides too', br2.p.x - 20, br2.p.y - 76, RED);
    }
  }

  function header(ctx, s, title, sub) {
    ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, 64);
    txt(ctx, 'IRONCURRENT', 18, 26, 30, GOLD, 900);
    txt(ctx, 'flip the current — the plates move, wood does not', 18, 50, 13, '#cfe3ee', 600);
    txt(ctx, title, W - 18, 26, 21, '#fff', 900, 'right');
    txt(ctx, sub, W - 18, 50, 13, '#cfe3ee', 600, 'right');
  }
  function footer(ctx, s) {
    var c = g.IC_DATA.counts;
    ctx.fillStyle = NAVY; ctx.fillRect(0, H - 78, W, 78);
    txt(ctx, 'TURN ' + s.turn + '   CHARGE ' + s.charge + '/' + s.chargeMax +
      '   POLARITY ' + s.polarity + '   WOOD+CORK IMMUNE   PLATES CARRY EVERYONE',
      18, H - 58, 14, '#fff', 800);
    rr(ctx, W - 196, H - 70, 84, 26, 8); ctx.fillStyle = '#fff'; ctx.fill();
    txt(ctx, 'UNDO [Z]', W - 154, H - 56, 13, INK, 800, 'center');
    rr(ctx, W - 104, H - 70, 88, 26, 8); ctx.fillStyle = RED; ctx.fill();
    txt(ctx, 'END TURN', W - 60, H - 56, 13, '#fff', 800, 'center');
    txt(ctx, 'FLIP · SLIDE · ANCHOR · GROUND · CHAIN · DEMAGNETISE',
      W / 2, H - 34, 19, GOLD, 900, 'center');
    txt(ctx, c.basins + ' basins · ' + c.maps + ' maps · ' + c.classes +
      ' classes · ' + c.skills + ' skills · ' + c.relics + ' relics · ' +
      c.bosses + ' bosses · ' + c.terrains + ' terrains · ' + c.stars +
      ' stars — NO DICE, NO HIT%', W / 2, H - 13, 13.5, '#cfe3ee', 700, 'center');
  }
  function planPanel(ctx, s) {
    var x = 676, w = 334, y = 76;
    var eel = s.units.filter(function (u) { return u.name === 'IRON EEL'; })[0];
    rr(ctx, x, y, w, 74, 10); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.stroke();
    txt(ctx, 'IRON EEL ' + eel.hp + ' → ' + (eel.hp - 18), x + 14, y + 22, 24, RED, 900);
    txt(ctx, g.IC_SIM.blindEndTurn(s), x + 14, y + 47, 12.5, RED, 800);
    txt(ctx, 'enemy flips + anchors plates too: terrain contested',
      x + 14, y + 64, 12.5, TEAL, 800);
    y += 84;
    g.IC_SIM.plans(s).forEach(function (pl, i) {
      var h = 104;
      rr(ctx, x, y, w, h, 10); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.strokeStyle = i === 0 ? '#2e7d4f' : '#b9c4cc';
      ctx.lineWidth = i === 0 ? 3 : 1.5; ctx.stroke();
      rr(ctx, x + 10, y + 10, 26, 26, 6); ctx.fillStyle = NAVY; ctx.fill();
      txt(ctx, String(pl.n), x + 23, y + 24, 16, '#fff', 900, 'center');
      txt(ctx, pl.title + (pl.charge ? ' · ' + pl.charge + '⚡' : ''),
        x + 44, y + 24, 15, INK, 900);
      txt(ctx, pl.lines[0], x + 14, y + 48, 12.5, INK, 700);
      txt(ctx, pl.lines[1], x + 14, y + 66, 12.5, INK, 700);
      txt(ctx, 'price: ' + pl.price, x + 14, y + 84, 12, RED, 800);
      txt(ctx, 'plan: ' + pl.plan, x + 14, y + 98, 12, TEAL, 700);
      y += h + 8;
    });
    txt(ctx, 'INTENTS exact: EEL bite -13 · HOUND -9 · BRUTE -11',
      x + 2, y + 8, 13, INK, 800);
    txt(ctx, 'LOG ' + s.log, x + 2, y + 28, 12.5, '#5a6a76', 700);
  }

  function drawCover(ctx, s) {
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
    header(ctx, s, 'FLIP NORTH: PLATES SLIDE 3, EEL −18 IN REEF',
      'map 57 of 108 · turn 8 · crash = tiles slid × 6 · drag = 7 − mass');
    drawBoard(ctx, s, false);
    drawUnits(ctx, s, false);
    // poles
    txt(ctx, 'N POLE', 66, 168, 15, RED, 900, 'center');
    ctx.strokeStyle = RED; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.arc(66, 128, 24, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(42, 128); ctx.lineTo(42, 152);
    ctx.moveTo(90, 128); ctx.lineTo(90, 152); ctx.stroke();
    txt(ctx, 'S POLE', 606, 540, 15, '#2e62c9', 900, 'center');
    ctx.strokeStyle = '#2e62c9';
    ctx.beginPath(); ctx.arc(606, 500, 24, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(582, 500); ctx.lineTo(582, 524);
    ctx.moveTo(630, 500); ctx.lineTo(630, 524); ctx.stroke();
    planPanel(ctx, s);
    footer(ctx, s);
  }
  function drawResolved(ctx, s) {
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
    header(ctx, s, 'RESOLVED: EEL 58→40, BRAM 26→15, HOUND 12→3',
      'plates now sit 3 north · next flip drags them back south');
    drawBoard(ctx, s, true);
    drawUnits(ctx, s, true);
    var x = 676, w = 334, y = 76;
    rr(ctx, x, y, w, 150, 10); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = TEAL; ctx.lineWidth = 2.5; ctx.stroke();
    txt(ctx, 'WHAT THE FLIP DID', x + 14, y + 24, 18, TEAL, 900);
    ['plate B carried EEL 3 into reef: 3×6 = -18',
     'plate A carried BRAM 3 into BRUTE: -11',
     'HOUND (off plate) dragged 3: overwatch -9',
     'SORA raft + PIP cork: did not move at all',
     'plate C slid empty — still contested'].forEach(function (t, i) {
      txt(ctx, '• ' + t, x + 14, y + 52 + i * 20, 13, INK, 700);
    });
    y += 162;
    rr(ctx, x, y, w, 150, 10); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.stroke();
    txt(ctx, 'ENEMY TURN — HE CONTESTS IT', x + 14, y + 24, 17, RED, 900);
    ['EEL crew flips SOUTH: plates slide back 3',
     'unless you anchor plate B for 1⚡ now',
     'BRUTE unmoors your anchor if he reaches it',
     'forecast printed exact before he confirms',
     'blind END TURN: BRAM 15→-2 in the reef'].forEach(function (t, i) {
      txt(ctx, '• ' + t, x + 14, y + 52 + i * 20, 13, INK, 700);
    });
    txt(ctx, 'LOG ' + s.log, x + 2, y + 172, 12.5, '#5a6a76', 700);
    footer(ctx, s);
  }
  function drawCodex(ctx, s) {
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
    header(ctx, s, 'CODEX: MATERIAL IS THE RULE',
      '30 classes · 150 skills · iron obeys, wood does not');
    var mats = g.IC_DATA.materials, x = 30, y = 92;
    mats.forEach(function (m, i) {
      var cx = x + (i % 3) * 322, cy = y + Math.floor(i / 3) * 168;
      rr(ctx, cx, cy, 306, 152, 12); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.strokeStyle = m.drags ? RED : '#2e7d4f'; ctx.lineWidth = 3; ctx.stroke();
      txt(ctx, m.label, cx + 16, cy + 28, 24, m.drags ? RED : '#2e7d4f', 900);
      txt(ctx, m.drags ? 'DRAGGED + RIDES PLATES' : 'IMMUNE — HOLDS STILL',
        cx + 16, cy + 56, 13, INK, 800);
      txt(ctx, m.note, cx + 16, cy + 78, 13, '#5a6a76', 600);
      var cls = g.IC_DATA.classes.filter(function (c) {
        return c.material === m.id;
      }).map(function (c) { return c.name.split(' ')[1]; }).join(' · ');
      txt(ctx, cls, cx + 16, cy + 106, 12, INK, 800);
      txt(ctx, '5 skills each · exact forecast, no hit%', cx + 16, cy + 130, 12.5, TEAL, 700);
    });
    txt(ctx, 'Plate rule: a plate carries EVERYONE on it, any material. ' +
      'Off a plate, only iron/steel/glass drag. Anchor a plate to contest it.',
      W / 2, 452, 15, INK, 800, 'center');
    footer(ctx, s);
  }
  function drawForge(ctx, s) {
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
    header(ctx, s, 'FORGE: 9 BASINS, 108 MAPS, 324 STARS',
      'every basin re-prices the flip: more plates, deeper flood');
    var basins = g.IC_DATA.basins;
    basins.forEach(function (b, i) {
      var cx = 30 + (i % 3) * 322, cy = 92 + Math.floor(i / 3) * 122;
      var done = i < 4, cur = i === 4;
      rr(ctx, cx, cy, 306, 108, 12);
      ctx.fillStyle = cur ? '#fff3d6' : '#fff'; ctx.fill();
      ctx.strokeStyle = cur ? GOLD : done ? TEAL : '#b9c4cc';
      ctx.lineWidth = cur ? 3.5 : 2; ctx.stroke();
      txt(ctx, (i + 1) + '. ' + b.toUpperCase(), cx + 16, cy + 26, 16, INK, 900);
      txt(ctx, '12 maps · ' + (2 + (i % 4)) + '–' + (5 + (i % 4)) +
        ' plates · flood depth ' + (1 + (i % 4)), cx + 16, cy + 52, 13, '#5a6a76', 700);
      txt(ctx, done ? '★★★ cleared · 36/36 stars' :
        cur ? '▶ map 57/108 · EEL basin boss next' : 'locked · boss: ' +
        g.IC_DATA.bosses[i * 2], cx + 16, cy + 80, 13.5,
        done ? TEAL : cur ? RED : '#8a97a3', 800);
    });
    txt(ctx, '22 bosses flip and anchor plates against you — the terrain is never yours for long.',
      W / 2, 478, 15, INK, 800, 'center');
    footer(ctx, s);
  }
  function draw(ctx, s) {
    if (s.scene === 'resolved') drawResolved(ctx, s);
    else if (s.scene === 'codex') drawCodex(ctx, s);
    else if (s.scene === 'forge') drawForge(ctx, s);
    else drawCover(ctx, s);
  }
  g.IC_RENDER = { draw: draw, W: W, H: H };
})(typeof window !== 'undefined' ? window : globalThis);
