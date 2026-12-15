// IRONCURRENT entry — keyboard + mouse, offline, no network.
// Keys: 1/2/3 preview priced plans, Enter confirm flip north,
// Z undo, E end turn (enemy flips back), Tab cycle scenes.
(function () {
  'use strict';
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var state = window.IC_SIM.freshState();
  var history = [];
  var params = new URLSearchParams(location.search);
  var scene = params.get('scene');
  if (scene === 'resolved') {
    window.IC_SIM.applyFlipNorth(state);
  } else if (scene === 'codex' || scene === 'forge') {
    state.scene = scene;
  }
  function draw() { window.IC_RENDER.draw(ctx, state); }
  function snapshot() { history.push(JSON.stringify(state)); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && state.scene === 'cover') {
      snapshot(); window.IC_SIM.applyFlipNorth(state);
    } else if (e.key === 'z' || e.key === 'Z') {
      if (history.length) state = JSON.parse(history.pop());
    } else if (e.key === 'e' || e.key === 'E') {
      snapshot();
      state.turn += 1;
      state.polarity = state.polarity === 'N' ? 'S' : 'N';
      state.log = 'enemy flipped polarity to ' + state.polarity +
        ' — plates slide back, forecast was exact';
      state.scene = 'cover';
    } else if (e.key === 'Tab') {
      e.preventDefault();
      var order = ['cover', 'resolved', 'codex', 'forge'];
      state.scene = order[(order.indexOf(state.scene) + 1) % order.length];
    } else if (e.key >= '1' && e.key <= '3') {
      state.log = 'plan ' + e.key + ' previewed — forecast exact, Enter confirms';
    }
    draw();
  });
  canvas.addEventListener('click', function (ev) {
    var rect = canvas.getBoundingClientRect();
    var x = (ev.clientX - rect.left) * 1024 / rect.width;
    var y = (ev.clientY - rect.top) * 640 / rect.height;
    if (x > 920 && y > 562 && y < 600 && state.scene === 'cover') {
      snapshot(); window.IC_SIM.applyFlipNorth(state);
    } else if (x > 684 && x < 1006 && y > 160 && y < 272 && state.scene === 'cover') {
      snapshot(); window.IC_SIM.applyFlipNorth(state);
    }
    draw();
  });
  draw();
})();
