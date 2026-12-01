// Ambiances sonores enregistrées, pilotées automatiquement par les situations.
// Trois couches sont tirées du même enregistrement de classe :
//  - calme : bavardage lointain et étouffé (filtre passe-bas)
//  - bavardage : l'enregistrement tel quel
//  - agitation : deux copies supplémentaires décalées et accélérées, plus brillantes
// Chaîne audio : couches -> bus (atténuation parole, lecture) -> master ; l'alarme va directement au master.
const Ambiance = (() => {
  const FICHIERS = { chat: 'sons/bavardage_classe.mp3', alarme: 'sons/alarme_incendie.wav' };
  const PRESETS = {
    silence: { calme: 0, bavardage: 0, agitation: 0 },
    chuchotement: { calme: 0.3, bavardage: 0, agitation: 0 },
    calme: { calme: 0.55, bavardage: 0, agitation: 0 },
    bavardage: { calme: 0, bavardage: 0.8, agitation: 0 },
    agitation: { calme: 0, bavardage: 0.9, agitation: 0.85 }
  };
  const DUCK = 0.55;     // volume de l'ambiance pendant qu'un personnage parle
  const LECTURE = 0.6;   // volume de l'ambiance pendant la lecture et le choix

  let ac = null, master = null, bus = null, buffers = {}, chargement = null, pret = false;
  let on = true, actuel = 'silence', alarmeSrc = null, alarmeGain = null;
  let duckOn = false, lectureOn = false, tension = 0, suite = null;
  const couches = {};
  const reglages = { calme: 1, bavardage: 1, agitation: 1, general: 1 };

  function ensure() {
    if (!ac) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ac = new Ctx();
      master = ac.createGain();
      master.gain.value = on ? reglages.general : 0;
      master.connect(ac.destination);
      bus = ac.createGain();
      bus.connect(master);
      charger();
    }
    if (ac.state === 'suspended') ac.resume();
  }

  function charger() {
    if (chargement) return chargement;
    chargement = Promise.all(Object.keys(FICHIERS).map(k =>
      fetch(FICHIERS[k]).then(r => { if (!r.ok) throw new Error(FICHIERS[k] + ' : ' + r.status); return r.arrayBuffer(); })
        .then(a => new Promise((ok, ko) => ac.decodeAudioData(a, ok, ko)))
        .then(b => { buffers[k] = b; })
    )).then(construire).catch(e => console.warn('Ambiance :', e));
    return chargement;
  }

  function courbe(entree) {
    const n = 64, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const t = i / (n - 1); c[i] = entree ? Math.sin(t * Math.PI / 2) : Math.cos(t * Math.PI / 2); }
    return c;
  }
  const FONDU_IN = courbe(true), FONDU_OUT = courbe(false);

  // Boucle sans coupure : fondu enchaîné de 3 s entre chaque passage
  function boucle(buf, dest, offset, vitesse) {
    const xf = 3;
    let prochain = ac.currentTime + 0.05, pos = offset || 0;
    function planifier() {
      while (prochain < ac.currentTime + 6) {
        const src = ac.createBufferSource(), g = ac.createGain();
        src.buffer = buf; src.playbackRate.value = vitesse || 1;
        src.connect(g).connect(dest);
        const duree = (buf.duration - pos) / (vitesse || 1);
        g.gain.setValueAtTime(0, prochain);
        g.gain.setValueCurveAtTime(FONDU_IN, prochain, xf);
        g.gain.setValueAtTime(1, prochain + duree - xf);
        g.gain.setValueCurveAtTime(FONDU_OUT, prochain + duree - xf, xf);
        src.start(prochain, pos);
        src.stop(prochain + duree + 0.05);
        prochain += duree - xf;
        pos = 0;
      }
    }
    planifier();
    setInterval(planifier, 1000);
  }

  function construire() {
    const chat = buffers.chat;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 850; lp.Q.value = 0.5;
    couches.calme = ac.createGain(); couches.calme.gain.value = 0;
    lp.connect(couches.calme).connect(bus);
    boucle(chat, lp, 0, 1);

    couches.bavardage = ac.createGain(); couches.bavardage.gain.value = 0;
    couches.bavardage.connect(bus);
    boucle(chat, couches.bavardage, 22, 1);

    const hs = ac.createBiquadFilter(); hs.type = 'highshelf'; hs.frequency.value = 2500; hs.gain.value = 5;
    couches.agitation = ac.createGain(); couches.agitation.gain.value = 0;
    hs.connect(couches.agitation).connect(bus);
    boucle(chat, hs, 44, 1.07);
    boucle(chat, hs, 9, 0.94);

    alarmeGain = ac.createGain(); alarmeGain.gain.value = 0; alarmeGain.connect(master);
    pret = true;
    appliquer(actuel, 0.05);
    majBus();
  }

  function cible(k) {
    const p = PRESETS[actuel];
    let v = p[k] * reglages[k];
    if (k === 'bavardage') v = Math.max(v, tension * 0.5);
    if (k === 'agitation') v += tension * 0.5;
    return v;
  }

  function appliquer(nom, tc) {
    if (suite) { clearTimeout(suite); suite = null; }
    actuel = nom;
    if (!pret) return;
    Object.keys(couches).forEach(k => {
      couches[k].gain.cancelScheduledValues(ac.currentTime);
      couches[k].gain.setTargetAtTime(cible(k), ac.currentTime, tc == null ? 0.4 : tc);
    });
  }

  // Ambiances nommées, y compris les enchaînements
  function jouer(nom) {
    if (nom === 'silence_tendu') {
      appliquer('silence', 0.05);
      suite = setTimeout(() => { suite = null; appliquer('chuchotement', 0.8); }, 1600);
      return;
    }
    appliquer(nom, nom === 'silence' ? 0.08 : 0.5);
  }

  // Compatibilité : un niveau numérique devient une ambiance
  function mur(v, tc) {
    appliquer(v <= 0.001 ? 'silence' : v < 0.04 ? 'calme' : v < 0.15 ? 'bavardage' : 'agitation', tc);
  }

  function majBus() {
    if (!pret) return;
    const v = (duckOn ? DUCK : 1) * (lectureOn ? LECTURE : 1);
    bus.gain.setTargetAtTime(v, ac.currentTime, duckOn ? 0.08 : 0.35);
  }
  function duck(v) { if (v !== duckOn) { duckOn = v; majBus(); } }
  function lecture(v) { if (v !== lectureOn) { lectureOn = v; majBus(); } }
  function setTension(t) { tension = Math.max(0, Math.min(1, t)); if (pret) appliquer(actuel, 0.8); }

  function alarme(actif) {
    if (!pret) { if (actif && ac) charger().then(() => alarme(true)); return; }
    if (actif && !alarmeSrc) {
      alarmeSrc = ac.createBufferSource();
      alarmeSrc.buffer = buffers.alarme; alarmeSrc.loop = true;
      alarmeSrc.connect(alarmeGain); alarmeSrc.start();
      alarmeGain.gain.setTargetAtTime(0.7, ac.currentTime, 0.02);
    } else if (!actif && alarmeSrc) {
      const s = alarmeSrc; alarmeSrc = null;
      alarmeGain.gain.setTargetAtTime(0, ac.currentTime, 0.05);
      setTimeout(() => s.stop(), 400);
    }
  }

  // Remet tout à zéro en douceur (changement d'écran)
  function finir() {
    tension = 0; duckOn = false; lectureOn = false;
    alarme(false);
    appliquer('silence', 0.25);
    majBus();
  }

  function regler(k, v) {
    reglages[k] = v;
    if (!ac) return;
    if (k === 'general') master.gain.setTargetAtTime(on ? v : 0, ac.currentTime, 0.05);
    else appliquer(actuel, 0.1);
  }

  function setOn(v) {
    on = v;
    if (master) master.gain.setTargetAtTime(v ? reglages.general : 0, ac.currentTime, 0.05);
  }

  return { ensure, appliquer, jouer, mur, duck, lecture, setTension, alarme, finir, regler, setOn,
    etat: () => (pret ? actuel : 'chargement') };
})();

// Règle par défaut : la conséquence sonore dépend du verdict, sauf si la situation précise autre chose
const AMBIANCE_PAR_VERDICT = { pertinent: 'calme', acceptable: 'bavardage', eviter: 'agitation' };
function ambianceApresChoix(sit, k) {
  if (sit.ambiances && sit.ambiances[k]) return sit.ambiances[k];
  const c = sit.choix.find(x => x.k === k);
  return c ? AMBIANCE_PAR_VERDICT[c.v] : 'silence';
}

// Branche les ambiances enregistrées sur le moteur de sons existant
if (typeof Audio8 !== 'undefined') {
  const ensure8 = Audio8.ensure, setOn8 = Audio8.setOn;
  Audio8.ensure = () => { ensure8(); Ambiance.ensure(); };
  Audio8.mur = (v, tc) => Ambiance.mur(v, tc);
  Audio8.setOn = v => { setOn8(v); Ambiance.setOn(v); };
}
