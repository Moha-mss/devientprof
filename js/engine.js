// Moteur de scènes en pixel art : décors, personnages, bulles et minuterie d'événements.
const SKINS = ['#f1c27d', '#c68642', '#8d5524', '#e0ac69', '#ffdbac'];
const HAIRS = ['#2b1d14', '#6b4226', '#111111', '#a0522d', '#d6b46a'];
const SHIRTS = ['#d85a30', '#378add', '#639922', '#7f77dd', '#d4537e', '#ba7517', '#1d9e75', '#888780'];

function Scene(canvas, layer) {
  this.c = canvas;
  this.x = canvas.getContext('2d');
  canvas.width = 160; canvas.height = 100;
  this.layer = layer;
  this.alive = false;
}

Scene.prototype.r = function (a, b, w, h, col) {
  this.x.fillStyle = col;
  this.x.fillRect(Math.round(a), Math.round(b), w, h);
};

Scene.prototype.load = function (sit) { this.sit = sit; this.reset(); };

Scene.prototype.reset = function () {
  const d = this.sit.scene;
  this.decor = d.decor;
  this.desks = [];
  [42, 66].forEach(y => [26, 66, 106].forEach(x => this.desks.push([x, y])));
  this.S = [];
  let i = 0;
  this.desks.forEach(dk => [4, 20].forEach(o => {
    this.S.push({
      x: dk[0] + o, y: dk[1] + 8, deskY: dk[1],
      sk: SKINS[i % 5], ha: HAIRS[(i * 3) % 5], sh: SHIRTS[(i * 5) % 8],
      f: 'back', st: 0, v: 1, m: 0, ang: 0, w: 0, hand: 0, phone: 0, paper: 0
    });
    i++;
  }));
  const p = d.prof || { x: 38, y: 24, f: 'front' };
  this.P = { x: p.x, y: p.y, f: p.f || 'back', sk: '#e8b98f', ha: '#3b2a20', sh: '#2f7f73', v: 1, w: 0, ang: 0, prof: 1 };
  const vi = d.visiteur || { x: 60, y: 24, f: 'front' };
  this.V = { x: vi.x, y: vi.y, f: vi.f || 'front', sk: '#c68642', ha: '#6b4226', sh: '#8f3f97', v: d.visiteur ? 1 : 0, w: 0, ang: 0, prof: 1 };
  if (d.vide) this.S.forEach(s => { s.v = 0; });
  this.fx = {};
  this.ev = []; this.hooks = []; this.over = []; this.under = [];
  this.bubbles = []; this.layer.innerHTML = ''; this.F = {};
};

Scene.prototype.play = function (fn) {
  this.reset();
  this.t0 = performance.now();
  fn(this);
  if (!this.alive) {
    this.alive = true;
    const step = t => { if (!this.alive) return; this.frame(t); requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
};

Scene.prototype.stop = function () {
  this.alive = false; this.layer.innerHTML = '';
  if (typeof Ambiance !== 'undefined') Ambiance.duck(false);
};

// Outils de script (tous les temps sont en ms depuis le début de la scène)
Scene.prototype.at = function (ms, fn) { this.ev.push({ t: ms, fn: fn, done: 0 }); };
Scene.prototype.during = function (a, b, fn) { this.hooks.push({ a: a, b: b, fn: fn }); };
Scene.prototype.once = function (k, fn) { if (!this.F[k]) { this.F[k] = 1; fn(); } };
Scene.prototype.overlay = function (fn) { this.over.push(fn); };
Scene.prototype.ambiance = function (nom, atMs) {
  this.at(atMs || 0, () => { if (typeof Ambiance !== 'undefined') Ambiance.jouer(nom); });
};
Scene.prototype.underlay = function (fn) { this.under.push(fn); };

Scene.prototype.say = function (x, y, txt, pitch, atMs) {
  const el = document.createElement('div');
  el.className = 'bub';
  el.style.left = (x / 1.6) + '%';
  el.style.top = y + '%';
  const dx = x < 45 ? -15 : (x > 115 ? -85 : -50);
  el.style.transform = 'translate(' + dx + '%, -100%)';
  this.layer.appendChild(el);
  this.bubbles.push({ el: el, txt: txt, p: pitch, d: atMs || 0, n: 0 });
};

Scene.prototype.clearSay = function () { this.layer.innerHTML = ''; this.bubbles = []; };

Scene.prototype.walk = function (a, pts, startMs, speed, opts) {
  opts = opts || {};
  let P = null;
  this.hooks.push({
    a: startMs, b: 1e9, fn: (e) => {
      if (a.done) return;
      if (!P) P = [[a.x, a.y]].concat(pts);
      let dist = (e - startMs) / 1000 * (speed || 22);
      a.w = 1;
      for (let i = 0; i < P.length - 1; i++) {
        const p0 = P[i], p1 = P[i + 1];
        const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
        if (dist <= L) { a.x = p0[0] + (p1[0] - p0[0]) * dist / L; a.y = p0[1] + (p1[1] - p0[1]) * dist / L; return; }
        dist -= L;
      }
      const last = P[P.length - 1];
      a.x = last[0]; a.y = last[1]; a.w = 0; a.done = 1;
      if (opts.vanish) a.v = 0;
      if (opts.onEnd) opts.onEnd();
    }
  });
};

Scene.prototype.frame = function (now) {
  const e = now - this.t0;
  const fr = Math.floor(now / 260) % 2;
  this.ev.forEach(v => { if (!v.done && e >= v.t) { v.done = 1; v.fn(); } });
  this.hooks.forEach(h => { if (e >= h.a && e <= h.b) h.fn(e, fr); });
  this.typeBubbles(now);
  this.drawDecor(fr);
  this.under.forEach(fn => fn(e, fr, this));
  const actors = this.S.filter(s => s.v);
  if (this.P.v) actors.push(this.P);
  if (this.V.v) actors.push(this.V);
  actors.sort((a, b) => a.y - b.y).forEach(s => this.drawPerson(s, fr));
  this.over.forEach(fn => fn(e, fr, this));
};

Scene.prototype.typeBubbles = function (now) {
  let blipped = false, parle = false;
  this.bubbles.forEach(b => {
    const n = Math.min(b.txt.length, Math.floor((now - this.t0 - b.d) / 45));
    // Un personnage « parle » pendant l'écriture de sa bulle et un court instant après
    if (n > 0 && now - this.t0 - b.d < b.txt.length * 45 + 700) parle = true;
    if (n > 0 && n > b.n) {
      b.el.style.visibility = 'visible';
      b.el.textContent = b.txt.slice(0, n);
      const ch = b.txt[n - 1];
      if (!blipped && ch !== ' ' && ch !== '.') { Audio8.blip(b.p); blipped = true; }
      b.n = n;
    }
  });
  if (typeof Ambiance !== 'undefined') Ambiance.duck(parle);
};

Scene.prototype.drawDecor = function (fr) {
  const r = this.r.bind(this), fx = this.fx;
  // Mur, fenêtre, sol, porte
  r(0, 0, 160, 22, '#cdbf9f'); r(0, 21, 160, 1, '#a89878');
  r(122, 4, 30, 13, '#8a6b45'); r(123, 5, 28, 11, '#a9d3ea'); r(136, 5, 1, 11, '#8a6b45');
  r(0, 22, 160, 78, '#ddd3c2');
  for (let i = 30; i < 100; i += 8) r(0, i, 160, 1, '#d3c8b5');
  for (let j = 0; j < 160; j += 16) r(j, 22, 1, 78, '#d3c8b5');
  r(150, 23, 9, 3, '#3aa35a');
  r(150, 27, 9, 26, '#7a5230'); r(151, 28, 7, 24, '#8c6038'); r(151, 40, 2, 2, '#e0c060');
  // Bureau du prof
  r(8, 26, 26, 7, '#8f6a43'); r(8, 26, 26, 2, '#a8825a');
  r(12, 21, 9, 6, '#2b2b2b'); r(13, 22, 7, 4, '#6fb3d9');

  if (this.decor === 'salle_info') {
    r(18, 3, 64, 16, '#8a6b45'); r(20, 4, 60, 14, '#2f5d50');
    r(24, 7, 22, 1, '#d9e6df'); r(24, 10, 32, 1, '#d9e6df'); r(24, 13, 16, 1, '#d9e6df');
    r(100, 4, 18, 13, '#8a6b45'); r(101, 5, 16, 11, '#a9d3ea');
    this.desks.forEach(([x, y]) => {
      [3, 19].forEach(o => {
        r(x + o, y - 5, 10, 6, '#2b2b2b');
        r(x + o + 1, y - 4, 8, 4, fx.glow && fr ? '#bfe6f7' : '#6fb3d9');
      });
      r(x, y, 32, 7, '#9b7650'); r(x, y, 32, 2, '#b38e66');
    });
  }

  if (this.decor === 'salle_classe') {
    // Tableau blanc
    r(8, 3, 50, 16, '#9a9a94'); r(9, 4, 48, 14, '#f4f4ef');
    for (let i = 0; i < (fx.wb || 0); i++) r(12, 7 + i * 3, 18 + ((i * 13) % 22), 1, '#2f4fa0');
    // Écran de projection
    r(66, 2, 46, 17, '#8a8a84'); r(67, 3, 44, 15, '#fbfbf8');
    if (fx.screen === 'nosignal') {
      r(67, 3, 44, 15, '#2b55c9');
      if (fr) { r(80, 9, 18, 3, '#ffffff'); r(84, 10, 10, 1, '#2b55c9'); }
    }
    // Vidéoprojecteur au plafond
    r(84, 30, 10, 5, '#6d6d6a'); r(85, 31, 8, 3, '#8b8b87'); r(87, 34, 4, 2, '#3a3a3a');
    if (fx.led) r(92, 31, 1, 1, fr ? '#ff9a2e' : '#6d6d6a');
    this.desks.forEach(([x, y]) => { r(x, y, 32, 7, '#9b7650'); r(x, y, 32, 2, '#b38e66'); });
  }
  if (this.decor === 'cuisine') {
    r(8, 3, 50, 16, '#9a9a94'); r(9, 4, 48, 14, '#f4f4ef');
    r(66, 6, 50, 12, '#b9c2c8'); for (let k = 0; k < 5; k++) r(70 + k * 9, 8, 6, 6, '#7d8a92');
    this.desks.forEach(([x, y]) => {
      r(x, y, 32, 7, '#a7b0b6'); r(x, y, 32, 2, '#d2d8dc');
      r(x + 4, y + 1, 5, 3, '#ffffff'); r(x + 5, y + 2, 3, 1, '#e24b4a');
      r(x + 21, y + 1, 5, 3, '#ffffff'); r(x + 22, y + 2, 3, 1, '#f0b429');
    });
  }
  if (this.decor === 'salon') {
    for (let k = 0; k < 6; k++) { r(10 + k * 18, 3, 12, 15, '#8a6b45'); r(11 + k * 18, 4, 10, 13, '#cfe7f2'); }
    this.desks.forEach(([x, y]) => {
      [4, 20].forEach(o => { r(x + o, y - 1, 8, 5, '#2b2b2b'); r(x + o + 2, y - 5, 4, 4, '#e0ac69'); r(x + o + 2, y - 6, 4, 2, '#6b4226'); });
      r(x, y + 3, 32, 3, '#d9cfc4');
    });
  }
  if (fx.voisin) {
    for (let k = 0; k < 3; k++) { const o = (k * 4 + (fr ? 2 : 0)); r(145 - o, 30 + k * 6, 2, 3, '#e24b4a'); }
  }
  // Feuilles sur les tables
  this.S.forEach(s => { if (s.paper && s.v) { r(s.x + 1, s.deskY + 2, 6, 4, '#ffffff'); r(s.x + 2, s.deskY + 3, 4, 1, '#9aa'); } });
};

Scene.prototype.drawPerson = function (s, fr) {
  const r = this.r.bind(this);
  if (s.couche) {
    // Élève allongé au sol
    const x = s.x - 4, y = s.y + 10;
    r(x, y, 12, 5, s.sh); r(x + 12, y, 5, 5, s.sk); r(x + 15, y, 2, 5, s.ha); r(x - 4, y + 1, 4, 3, '#2c2c3a');
    if (s.m && fr) { r(x + 6, y - 8, 2, 4, '#f0b429'); r(x + 6, y - 3, 2, 1, '#f0b429'); }
    return;
  }
  const x = s.x, y = s.y - (s.st ? 3 : 0);
  if (s.prof) {
    r(x + 1, y + 12, 2, 4, '#2c2c3a'); r(x + 5, y + 12, 2, 4, '#2c2c3a');
    r(x, y + 5, 8, 8, s.sh);
  } else {
    if (!s.w && !s.st) r(x, y + 13, 8, 2, '#555555');
    if (s.w || s.st) { r(x + 1, y + 13, 2, 3, '#2c2c3a'); r(x + 5, y + 13, 2, 3, '#2c2c3a'); }
    r(x, y + 6, 8, 8, s.sh);
  }
  const hy = s.prof ? y - 1 : y;
  r(x + 1, hy, 6, 6, s.sk);
  if (s.f === 'back') {
    r(x + 1, hy, 6, 4, s.ha); r(x + 1, hy + 4, 1, 1, s.ha); r(x + 6, hy + 4, 1, 1, s.ha);
  } else {
    r(x + 1, hy, 6, 2, s.ha);
    r(x + 2, hy + 3, 1, 1, '#222'); r(x + 5, hy + 3, 1, 1, '#222');
    if (s.ang) { r(x + 2, hy + 2, 2, 1, '#b02020'); r(x + 4, hy + 2, 2, 1, '#b02020'); r(x + 3, hy + 5, 2, 1, '#7a2a2a'); }
    else r(x + 3, hy + 5, 2, 1, '#7a4a3a');
  }
  if (s.hand) { r(x + 7, hy - 5, 1, 6, s.sk); r(x + 7, hy - 6, 2, 2, s.sk); }
  if (s.sl) { r(x, hy + 3, 8, 3, s.ha); if (fr) { r(x + 8, hy - 4, 3, 1, '#ffffff'); r(x + 9, hy - 3, 1, 1, '#ffffff'); r(x + 8, hy - 2, 3, 1, '#ffffff'); } }
  if (s.q && fr) { r(x + 2, hy - 10, 4, 1, '#378add'); r(x + 5, hy - 9, 1, 2, '#378add'); r(x + 3, hy - 7, 2, 1, '#378add'); r(x + 3, hy - 5, 2, 1, '#378add'); }
  if (s.phone) r(x + 8, y + 7, 2, 3, fr ? '#9ff0ff' : '#5fd0ff');
  if (s.ang && fr) {
    r(x + 8, hy - 2, 1, 2, '#e24b4a'); r(x + 9, hy - 3, 2, 1, '#e24b4a');
    r(x - 2, hy - 2, 1, 2, '#e24b4a'); r(x - 3, hy - 3, 1, 1, '#e24b4a');
  }
  if (s.m && fr) { r(x + 3, hy - 8, 2, 4, '#f0b429'); r(x + 3, hy - 3, 2, 1, '#f0b429'); }
};
