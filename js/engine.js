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
  this.debout = DECORS_DEBOUT.indexOf(this.decor) >= 0;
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

// Décors sans tables d'élèves : les élèves y sont debout
const DECORS_DEBOUT = ['couloir', 'cour', 'infirmerie', 'bureau', 'salle_profs', 'gymnase', 'musee', 'entreprise'];
// Décors construits sur la salle de classe de base (mur, fenêtre, sol, porte, bureau du prof)
const DECORS_SALLE = ['salle_classe', 'salle_classe2', 'salle_classe3', 'salle_info', 'cuisine', 'salon', 'cdi', 'labo', 'atelier', 'refectoire'];

Scene.prototype.drawDecor = function (fr) {
  const r = this.r.bind(this), fx = this.fx, d = this.decor;
  const tables = (col, haut) => this.desks.forEach(([x, y]) => { r(x, y, 32, 7, col); r(x, y, 32, 2, haut); });
  const sol = (c1, c2) => { r(0, 22, 160, 78, c1); for (let i = 30; i < 100; i += 8) r(0, i, 160, 1, c2); for (let j = 0; j < 160; j += 16) r(j, 22, 1, 78, c2); };
  const porte = () => { r(150, 23, 9, 3, '#3aa35a'); r(150, 27, 9, 26, '#7a5230'); r(151, 28, 7, 24, '#8c6038'); r(151, 40, 2, 2, '#e0c060'); };
  const fenetre = (x) => { r(x, 4, 30, 13, '#8a6b45'); r(x + 1, 5, 28, 11, '#a9d3ea'); r(x + 14, 5, 1, 11, '#8a6b45'); };

  if (DECORS_SALLE.indexOf(d) >= 0) {
    const mur = { salle_classe2: '#c9d6e3', salle_classe3: '#d9e3c8', cdi: '#e8dcc8', labo: '#e6ecef', atelier: '#b9bcc0', refectoire: '#ece6da' }[d] || '#cdbf9f';
    r(0, 0, 160, 22, mur); r(0, 21, 160, 1, '#a89878');
    fenetre(122);
    if (d === 'atelier') sol('#a7a9ab', '#9a9c9e');
    else if (d === 'labo' || d === 'refectoire') sol('#e4e1da', '#d6d2c8');
    else if (d === 'salle_classe2') sol('#d8cdb8', '#cdc1aa');
    else sol('#ddd3c2', '#d3c8b5');
    porte();
    if (d !== 'refectoire') { r(8, 26, 26, 7, '#8f6a43'); r(8, 26, 26, 2, '#a8825a'); r(12, 21, 9, 6, '#2b2b2b'); r(13, 22, 7, 4, '#6fb3d9'); }
  }

  if (d === 'salle_info') {
    r(18, 3, 64, 16, '#8a6b45'); r(20, 4, 60, 14, '#2f5d50');
    r(24, 7, 22, 1, '#d9e6df'); r(24, 10, 32, 1, '#d9e6df'); r(24, 13, 16, 1, '#d9e6df');
    r(100, 4, 18, 13, '#8a6b45'); r(101, 5, 16, 11, '#a9d3ea');
    this.desks.forEach(([x, y]) => {
      [3, 19].forEach(o => { r(x + o, y - 5, 10, 6, '#2b2b2b'); r(x + o + 1, y - 4, 8, 4, fx.glow && fr ? '#bfe6f7' : '#6fb3d9'); });
      r(x, y, 32, 7, '#9b7650'); r(x, y, 32, 2, '#b38e66');
    });
  }
  if (d === 'salle_classe') {
    r(8, 3, 50, 16, '#9a9a94'); r(9, 4, 48, 14, '#f4f4ef');
    for (let i = 0; i < (fx.wb || 0); i++) r(12, 7 + i * 3, 18 + ((i * 13) % 22), 1, '#2f4fa0');
    r(66, 2, 46, 17, '#8a8a84'); r(67, 3, 44, 15, '#fbfbf8');
    if (fx.screen === 'nosignal') { r(67, 3, 44, 15, '#2b55c9'); if (fr) { r(80, 9, 18, 3, '#ffffff'); r(84, 10, 10, 1, '#2b55c9'); } }
    r(84, 30, 10, 5, '#6d6d6a'); r(85, 31, 8, 3, '#8b8b87'); r(87, 34, 4, 2, '#3a3a3a');
    if (fx.led) r(92, 31, 1, 1, fr ? '#ff9a2e' : '#6d6d6a');
    tables('#9b7650', '#b38e66');
  }
  if (d === 'salle_classe2') {
    // Tableau noir à craie et affiches
    r(8, 3, 58, 16, '#6b4f32'); r(9, 4, 56, 14, '#2f5a3a');
    r(13, 7, 20, 1, '#e8efe6'); r(13, 10, 30, 1, '#e8efe6'); r(13, 13, 14, 1, '#e8efe6'); r(48, 15, 8, 1, '#e8efe6');
    r(74, 4, 14, 12, '#f2d16b'); r(76, 6, 10, 2, '#c0392b'); r(76, 10, 8, 1, '#555'); r(76, 12, 9, 1, '#555');
    r(92, 3, 22, 14, '#fff'); r(93, 4, 20, 12, '#8fc1e3'); r(97, 7, 8, 5, '#6aa84f'); r(104, 9, 6, 4, '#6aa84f');
    tables('#c49a6c', '#d8b388');
  }
  if (d === 'salle_classe3') {
    // Tableau blanc, panneau de liège, plante, tables grises
    r(8, 3, 46, 16, '#9a9a94'); r(9, 4, 44, 14, '#f4f4ef'); r(13, 8, 22, 1, '#c0392b'); r(13, 11, 30, 1, '#2f4fa0');
    r(62, 3, 34, 15, '#7a5a35'); r(63, 4, 32, 13, '#c8a165');
    [[66, 6, '#fff'], [76, 5, '#f7e27a'], [86, 7, '#bfe3c3'], [70, 11, '#f6b6c0']].forEach(([x, y, c]) => r(x, y, 7, 5, c));
    r(104, 12, 6, 9, '#b5523b'); r(102, 6, 10, 7, '#3aa35a'); r(105, 3, 4, 4, '#4fbf6a');
    tables('#8d8d8d', '#a9a9a9');
  }
  if (d === 'cuisine') {
    r(8, 3, 50, 16, '#9a9a94'); r(9, 4, 48, 14, '#f4f4ef');
    r(66, 6, 50, 12, '#b9c2c8'); for (let k = 0; k < 5; k++) r(70 + k * 9, 8, 6, 6, '#7d8a92');
    this.desks.forEach(([x, y]) => {
      r(x, y, 32, 7, '#a7b0b6'); r(x, y, 32, 2, '#d2d8dc');
      r(x + 4, y + 1, 5, 3, '#ffffff'); r(x + 5, y + 2, 3, 1, '#e24b4a');
      r(x + 21, y + 1, 5, 3, '#ffffff'); r(x + 22, y + 2, 3, 1, '#f0b429');
    });
  }
  if (d === 'salon') {
    for (let k = 0; k < 6; k++) { r(10 + k * 18, 3, 12, 15, '#8a6b45'); r(11 + k * 18, 4, 10, 13, '#cfe7f2'); }
    this.desks.forEach(([x, y]) => {
      [4, 20].forEach(o => { r(x + o, y - 1, 8, 5, '#2b2b2b'); r(x + o + 2, y - 5, 4, 4, '#e0ac69'); r(x + o + 2, y - 6, 4, 2, '#6b4226'); });
      r(x, y + 3, 32, 3, '#d9cfc4');
    });
  }
  if (d === 'cdi') {
    // Étagères de livres sur tout le mur
    r(40, 2, 78, 19, '#8a6b45');
    const cols = ['#c0392b', '#2f4fa0', '#3aa35a', '#f0b429', '#8e44ad', '#d85a30', '#1d9e75'];
    [3, 11].forEach((y, l) => { r(41, y + 7, 76, 1, '#6b4f32'); for (let k = 0; k < 25; k++) r(42 + k * 3, y + (k % 3 === 0 ? 1 : 0), 2, 7 - (k % 3 === 0 ? 1 : 0), cols[(k + l * 3) % 7]); });
    r(10, 6, 22, 10, '#fff'); r(12, 9, 6, 4, '#1d9e75'); r(20, 9, 4, 4, '#1d9e75'); r(26, 9, 4, 4, '#1d9e75');
    r(104, 26, 5, 6, '#b5523b'); r(102, 21, 9, 6, '#3aa35a');
    tables('#c9a26b', '#ddb985');
  }
  if (d === 'labo') {
    // Hotte, étagère de flacons, paillasses avec évier
    r(8, 2, 30, 14, '#9aa3a8'); r(10, 4, 26, 10, '#c3cbd0'); r(18, 0, 10, 2, '#9aa3a8');
    r(48, 12, 64, 2, '#8a6b45');
    [['#e24b4a', 52], ['#378add', 60], ['#3aa35a', 68], ['#f0b429', 76], ['#8e44ad', 84], ['#e24b4a', 92], ['#378add', 100]].forEach(([c, x]) => { r(x, 6, 4, 6, '#dfe9ee'); r(x, 9, 4, 3, c); r(x + 1, 4, 2, 2, '#dfe9ee'); });
    this.desks.forEach(([x, y]) => { r(x, y, 32, 7, '#f2f2f2'); r(x, y, 32, 2, '#3a3a3a'); r(x + 13, y, 6, 2, '#9aa3a8'); r(x + 15, y - 3, 1, 3, '#9aa3a8'); });
  }
  if (d === 'atelier') {
    // Panneau à outils et bandes de sécurité
    r(8, 3, 70, 16, '#c9b48a'); for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) r(11 + i * 7, 6 + j * 5, 1, 1, '#7a6a4a');
    r(14, 6, 2, 9, '#555'); r(12, 6, 6, 2, '#555'); r(26, 7, 8, 2, '#c0392b'); r(29, 9, 2, 6, '#555'); r(42, 6, 3, 10, '#888'); r(54, 8, 10, 3, '#f0b429'); r(66, 6, 2, 10, '#555');
    r(86, 4, 24, 14, '#f0b429'); r(88, 6, 20, 10, '#2b2b2b'); r(96, 8, 4, 6, '#f0b429');
    for (let k = 0; k < 160; k += 8) { r(k, 36, 4, 2, '#f0b429'); r(k + 4, 36, 4, 2, '#2b2b2b'); }
    this.desks.forEach(([x, y]) => { r(x, y, 32, 7, '#8a9096'); r(x, y, 32, 2, '#b3b9be'); r(x + 2, y - 3, 5, 3, '#555'); r(x + 25, y - 3, 5, 3, '#555'); });
  }
  if (d === 'refectoire') {
    for (let i = 0; i < 160; i += 8) for (let j = 0; j < 20; j += 8) r(i, j, 7, 7, '#e2dccd');
    r(6, 8, 60, 13, '#b9c2c8'); r(6, 8, 60, 3, '#d2d8dc'); for (let k = 0; k < 6; k++) r(10 + k * 9, 12, 6, 4, ['#f0b429', '#e24b4a', '#3aa35a'][k % 3]);
    this.desks.forEach(([x, y]) => { r(x - 2, y, 36, 7, '#d6c3a0'); r(x - 2, y, 36, 2, '#e8d8b8'); r(x + 3, y + 2, 8, 3, '#9ab'); r(x + 21, y + 2, 8, 3, '#9ab'); });
  }

  if (d === 'couloir') {
    r(0, 0, 160, 30, '#d8c9a8'); r(0, 22, 160, 8, '#b9a985'); r(0, 29, 160, 1, '#8f8063');
    for (let k = 0; k < 14; k++) { const x = 4 + k * 9; if (x > 60 && x < 84) continue; r(x, 4, 8, 22, ['#3a6fc4', '#2f5a9a'][k % 2]); r(x + 1, 6, 6, 1, '#1f3f70'); r(x + 1, 9, 6, 1, '#1f3f70'); r(x + 6, 14, 1, 3, '#c9d6e3'); }
    r(64, 2, 18, 28, '#7a5230'); r(66, 4, 14, 24, '#8c6038'); r(67, 6, 12, 6, '#a9d3ea'); r(78, 17, 2, 2, '#e0c060');
    r(0, 30, 160, 70, '#cfcfc8'); for (let i = 30; i < 100; i += 10) r(0, i, 160, 1, '#bdbdb5'); for (let j = 0; j < 160; j += 20) r(j, 30, 1, 70, '#bdbdb5');
    r(140, 4, 14, 6, '#3aa35a'); r(142, 6, 10, 2, '#fff');
  }
  if (d === 'cour') {
    r(0, 0, 160, 14, '#a9d3ea'); r(20, 3, 14, 3, '#fff'); r(26, 2, 8, 2, '#fff'); r(110, 5, 18, 3, '#fff');
    r(0, 10, 160, 20, '#d9c09a'); r(0, 10, 160, 2, '#b5523b');
    for (let k = 0; k < 10; k++) { r(6 + k * 16, 14, 8, 6, '#8a6b45'); r(7 + k * 16, 15, 6, 4, '#a9d3ea'); r(6 + k * 16, 22, 8, 6, '#8a6b45'); r(7 + k * 16, 23, 6, 4, '#a9d3ea'); }
    r(74, 20, 12, 10, '#7a5230');
    r(0, 30, 160, 70, '#9a9a92'); r(0, 30, 160, 1, '#7d7d76');
    r(20, 60, 120, 1, '#f4f4ef'); r(80, 36, 1, 60, '#f4f4ef'); r(70, 56, 20, 1, '#f4f4ef'); r(70, 64, 20, 1, '#f4f4ef');
    [[4, 40], [146, 44]].forEach(([x, y]) => { r(x + 3, y, 3, 14, '#6b4a2b'); r(x - 2, y - 12, 14, 13, '#3aa35a'); r(x, y - 15, 10, 4, '#4fbf6a'); });
    r(52, 88, 24, 3, '#8a6b45'); r(54, 91, 2, 4, '#5a4a3a'); r(72, 91, 2, 4, '#5a4a3a');
  }
  if (d === 'infirmerie') {
    r(0, 0, 160, 22, '#dfeee8'); r(0, 21, 160, 1, '#a8c0b6'); fenetre(64); sol('#eef2ef', '#e0e6e2'); porte();
    r(10, 3, 20, 16, '#fff'); r(10, 3, 20, 16, '#fff'); r(18, 6, 4, 10, '#e24b4a'); r(15, 9, 10, 4, '#e24b4a');
    r(100, 4, 16, 15, '#fff'); r(101, 5, 14, 13, '#cfd8dc'); r(102, 7, 5, 4, '#fff'); r(109, 7, 5, 4, '#fff'); r(102, 13, 12, 4, '#fff');
    r(104, 40, 40, 10, '#8aa'); r(104, 38, 40, 4, '#fff'); r(104, 36, 9, 4, '#fff'); r(104, 50, 2, 8, '#777'); r(142, 50, 2, 8, '#777');
    r(8, 26, 26, 7, '#c9d2d6'); r(8, 26, 26, 2, '#e1e7ea');
  }
  if (d === 'bureau') {
    r(0, 0, 160, 22, '#e3d5c0'); r(0, 21, 160, 1, '#a89878'); fenetre(122); sol('#cfb895', '#c2aa85'); porte();
    r(8, 3, 50, 17, '#8a6b45'); [5, 12].forEach(y => { r(9, y + 6, 48, 1, '#6b4f32'); for (let k = 0; k < 14; k++) r(10 + k * 3.3, y, 3, 6, ['#c0392b', '#2f4fa0', '#3aa35a', '#f0b429'][k % 4]); });
    r(70, 5, 14, 10, '#fff'); r(72, 7, 10, 1, '#555'); r(72, 10, 8, 1, '#555');
    r(44, 38, 72, 10, '#7a5230'); r(44, 38, 72, 3, '#9b7650'); r(50, 32, 10, 7, '#2b2b2b'); r(51, 33, 8, 5, '#6fb3d9'); r(96, 35, 12, 3, '#fff');
    r(140, 20, 8, 12, '#b5523b'); r(138, 12, 12, 9, '#3aa35a');
    [[58, 56], [92, 56]].forEach(([x, y]) => { r(x, y, 10, 3, '#6b4f32'); r(x, y - 7, 2, 7, '#6b4f32'); r(x + 1, y + 3, 1, 5, '#555'); r(x + 8, y + 3, 1, 5, '#555'); });
  }
  if (d === 'salle_profs') {
    r(0, 0, 160, 22, '#e6dccb'); r(0, 21, 160, 1, '#a89878'); fenetre(122); sol('#d6cbb6', '#cabfa8'); porte();
    r(6, 3, 50, 17, '#8a6b45'); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { r(7 + i * 6, 4 + j * 5, 5, 4, '#a8825a'); if ((i + j) % 3 === 0) r(8 + i * 6, 5 + j * 5, 3, 2, '#fff'); }
    r(64, 6, 12, 14, '#2b2b2b'); r(66, 8, 8, 4, '#c0392b'); r(68, 14, 4, 3, '#fff');
    r(84, 4, 26, 14, '#c8a165'); r(86, 6, 8, 6, '#fff'); r(96, 7, 8, 5, '#f7e27a');
    r(30, 52, 100, 12, '#9b7650'); r(30, 52, 100, 3, '#b38e66'); r(50, 49, 5, 3, '#fff'); r(90, 49, 6, 3, '#e24b4a');
  }
  if (d === 'gymnase') {
    r(0, 0, 160, 34, '#d9c9a8'); for (let k = 0; k < 8; k++) { r(6 + k * 20, 3, 12, 8, '#8a6b45'); r(7 + k * 20, 4, 10, 6, '#cfe7f2'); }
    r(74, 12, 12, 10, '#fff'); r(78, 22, 4, 1, '#e24b4a'); r(76, 23, 8, 1, '#e24b4a');
    r(0, 34, 160, 66, '#c8955a'); for (let i = 34; i < 100; i += 6) r(0, i, 160, 1, '#b8854c');
    r(10, 40, 140, 1, '#2f4fa0'); r(10, 96, 140, 1, '#2f4fa0'); r(80, 40, 1, 56, '#2f4fa0'); r(70, 62, 20, 1, '#e24b4a');
  }
  if (d === 'musee') {
    r(0, 0, 160, 40, '#efe9df'); r(0, 39, 160, 1, '#c9bfae');
    [[10, 8, 22, 18, '#c0392b', '#f0b429'], [44, 6, 30, 22, '#2f4fa0', '#a9d3ea'], [86, 8, 22, 18, '#3aa35a', '#f7e27a'], [120, 10, 26, 16, '#8e44ad', '#f6b6c0']].forEach(([x, y, w, h, a, b]) => {
      r(x, y, w, h, '#b38e3a'); r(x + 2, y + 2, w - 4, h - 4, b); r(x + 4, y + 4, (w - 8) / 2, h - 8, a);
    });
    r(0, 40, 160, 60, '#c9b48a'); for (let j = 0; j < 160; j += 10) r(j, 40, 1, 60, '#bba67c');
    r(10, 34, 140, 1, '#8a6b45'); [10, 50, 90, 130, 150].forEach(x => r(x, 34, 2, 8, '#b38e3a'));
    r(60, 86, 40, 4, '#6b4f32'); r(62, 90, 2, 5, '#555'); r(96, 90, 2, 5, '#555');
  }
  if (d === 'entreprise') {
    r(0, 0, 160, 22, '#f0e6d2'); r(0, 21, 160, 1, '#a89878'); sol('#e2d6c0', '#d6c9b0');
    r(6, 2, 70, 19, '#8a6b45'); [6, 13].forEach(y => { r(7, y + 6, 68, 1, '#6b4f32'); for (let k = 0; k < 11; k++) r(9 + k * 6, y + 1, 4, 5, ['#e24b4a', '#378add', '#3aa35a', '#f0b429', '#ffffff'][k % 5]); });
    r(84, 3, 36, 15, '#2b2b2b'); r(86, 5, 32, 11, '#a9d3ea'); r(90, 8, 24, 4, '#1d9e75');
    r(126, 2, 28, 20, '#7a5230'); r(128, 4, 24, 16, '#a9d3ea');
    r(30, 44, 70, 10, '#7a5230'); r(30, 44, 70, 3, '#9b7650'); r(84, 40, 10, 5, '#2b2b2b'); r(86, 41, 6, 3, '#6fb3d9');
  }

  if (fx.voisin) {
    for (let k = 0; k < 3; k++) { const o = (k * 4 + (fr ? 2 : 0)); r(145 - o, 30 + k * 6, 2, 3, '#e24b4a'); }
  }
  // Feuilles sur les tables
  if (!this.debout) this.S.forEach(s => { if (s.paper && s.v) { r(s.x + 1, s.deskY + 2, 6, 4, '#ffffff'); r(s.x + 2, s.deskY + 3, 4, 1, '#9aa'); } });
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
    const deb = s.st || this.debout;
    if (!s.w && !deb) r(x, y + 13, 8, 2, '#555555');
    if (s.w || deb) { r(x + 1, y + 13, 2, 3, '#2c2c3a'); r(x + 5, y + 13, 2, 3, '#2c2c3a'); }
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
