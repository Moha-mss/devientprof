// Mises en scène types : une situation décrit seulement son décor, son type de scène et ses répliques.
// Le moteur fabrique l'intro et les quatre conséquences, selon le verdict de chaque réponse.
//
// scene: {
//   decor, prof?, visiteur?, vide?,
//   type: 'classe' | 'interpellation' | 'conflit' | 'confusion' | 'telephone' | 'dormeur' | 'voisin' | 'visiteur' | 'retard',
//   cible, cible2, groupe: [indices],      // élèves concernés
//   colere: bool, profTel: bool,            // détails visuels
//   ambiance: 'calme' | 'bavardage' | 'agitation' | 'silence' | 'silence_tendu',
//   intro: [{ qui: 'prof' | 'visiteur' | 'cible' | 'cible2' | indice, txt, t }],
//   repliques: { A: { p: 'réplique du prof', r: 'réaction', qui: 'cible' }, ... }
// }
const MES = (() => {
  const VOIX = { prof: 200, visiteur: 160 };

  function acteur(sc, scn, qui) {
    if (qui === 'prof') return sc.P;
    if (qui === 'visiteur') return sc.V;
    if (qui === 'cible') return sc.S[scn.cible];
    if (qui === 'cible2') return sc.S[scn.cible2];
    return sc.S[qui];
  }
  function voix(qui, scn) {
    if (VOIX[qui]) return VOIX[qui];
    const i = qui === 'cible' ? scn.cible : qui === 'cible2' ? scn.cible2 : qui;
    return 300 + ((i || 0) * 37) % 140;
  }
  function dire(sc, scn, qui, txt, t) {
    const a = acteur(sc, scn, qui);
    if (!a || !txt) return;
    sc.say(a.x + 4, a.y - (a.prof ? 2 : 3), txt, voix(qui, scn), t);
  }
  function groupe(scn) { return scn.groupe || []; }

  // État visuel de départ, commun à l'intro et aux conséquences
  function poser(sc, scn) {
    const c = sc.S[scn.cible], c2 = sc.S[scn.cible2];
    if (scn.profTel) sc.P.phone = 1;
    if (scn.seul) sc.S.forEach((s, i) => { if (i !== scn.cible && i !== scn.cible2) s.v = 0; });
    switch (scn.type) {
      case 'interpellation':
        if (c) { c.f = scn.seRetourne ? 'front' : c.f; c.ang = scn.colere ? 1 : 0; }
        break;
      case 'conflit':
        [c, c2].forEach(s => { if (s) { s.st = 1; s.ang = 1; } });
        break;
      case 'confusion':
        groupe(scn).forEach(i => { sc.S[i].q = 1; });
        break;
      case 'telephone':
        if (c) c.phone = 1;
        break;
      case 'dormeur':
        if (c) c.sl = 1;
        break;
      case 'voisin':
        sc.fx.voisin = 1;
        break;
      case 'retard':
        groupe(scn).forEach(i => { sc.S[i].v = 0; });
        break;
    }
    groupe(scn).forEach(i => { if (scn.type !== 'confusion' && scn.type !== 'retard') sc.S[i].m = 1; });
  }

  function intro(sit, sc) {
    const scn = sit.scene;
    poser(sc, scn);
    sc.ambiance(scn.ambiance || 'bavardage', 0);
    if (scn.type === 'conflit') sc.at(300, () => Audio8.play('scrape'));
    if (scn.type === 'retard') {
      groupe(scn).forEach((i, n) => {
        const s = sc.S[i], x0 = s.x, y0 = s.y, t = 700 + n * 1500;
        sc.at(t, () => { s.v = 1; s.x = 146; s.y = 34; Audio8.play('door'); });
        sc.walk(s, [[140, 84], [x0, 84], [x0, y0]], t + 50, 40, { onEnd: () => { s.w = 0; } });
      });
    }
    (scn.intro || []).forEach(l => dire(sc, scn, l.qui, l.txt, l.t || 0));
  }

  // Conséquence générique : la classe réagit selon le verdict
  function issue(sit, sc, k) {
    const scn = sit.scene, ch = sit.choix.find(x => x.k === k), v = ch.v;
    poser(sc, scn);
    if (scn.type === 'retard') groupe(scn).forEach(i => { sc.S[i].v = 1; });
    const rep = (scn.repliques || {})[k] || {};
    dire(sc, scn, 'prof', rep.p, 200);
    const c = sc.S[scn.cible], c2 = sc.S[scn.cible2];
    const tReac = 400 + (rep.p ? rep.p.length * 45 : 0) + 500;

    if (v === 'pertinent') {
      sc.at(tReac - 200, () => {
        sc.S.forEach(s => { s.m = 0; s.q = 0; });
        [c, c2].forEach(s => { if (s) { s.ang = 0; s.st = 0; s.sl = 0; if (scn.type === 'telephone') s.phone = 0; } });
        if (scn.profTel) sc.P.phone = 0;
        sc.fx.voisin = 0;
        if (scn.travail !== false) sc.S.forEach(s => { if (s.v) s.paper = 1; });
      });
    } else if (v === 'acceptable') {
      sc.at(tReac - 200, () => {
        sc.S.forEach((s, i) => { if (i % 2) { s.m = 0; s.q = 0; } });
        [c, c2].forEach(s => { if (s) { s.st = 0; s.sl = 0; } });
      });
    } else {
      sc.at(tReac - 200, () => {
        if (scn.seul) return;
        Audio8.play('scrape');
        [c, c2].forEach(s => { if (s && scn.type !== 'dormeur') s.ang = 1; });
      });
      sc.during(tReac, 1e9, (e, fr) => sc.S.forEach((s, i) => {
        if (s === c || s === c2 || !s.v) return;
        if (scn.type === 'dormeur' || scn.calmeSiEchec) { s.m = i % 3 === 0 ? 1 : 0; return; }
        s.m = (i % 2 === fr) ? 1 : 0; s.st = i % 4 === 0 ? 1 : 0;
      }));
    }
    if (rep.r) dire(sc, scn, rep.qui || (scn.cible != null ? 'cible' : 'visiteur'), rep.r, tReac);
  }

  // Transforme une situation décrite par « scene.type » en situation jouable
  function preparer(sit) {
    const scn = sit.scene;
    if (!scn || !scn.type || sit.intro) return;
    sit.intro = function (sc) { intro(sit, sc); };
    sit.issues = {};
    sit.choix.forEach(c => { sit.issues[c.k] = function (sc) { issue(sit, sc, c.k); }; });
    if (scn.seul && !scn.ambianceFixe) scn.ambianceFixe = 'silence';
    if (scn.seul) { scn.calmeSiEchec = true; scn.travail = false; }
    if (scn.vide || scn.ambianceFixe) {
      const a = scn.ambianceFixe || 'silence';
      sit.ambiances = sit.ambiances || {};
      sit.choix.forEach(c => { if (!sit.ambiances[c.k]) sit.ambiances[c.k] = a; });
    }
  }

  return { preparer };
})();
