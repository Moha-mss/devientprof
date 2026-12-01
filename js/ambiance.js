// Ambiances sonores enregistrées : boucles sans coupure et mélange de couches.
// Trois niveaux sont tirés du même enregistrement de classe :
//  - calme : bavardage lointain et étouffé (filtre passe-bas)
//  - bavardage : l'enregistrement tel quel
//  - agitation : deux copies supplémentaires décalées et accélérées, plus brillantes
const Ambiance = (() => {
  const FICHIERS = { chat: 'sons/bavardage_classe.mp3', alarme: 'sons/alarme_incendie.wav' };
  const PRESETS = {
    silence: { calme: 0, bavardage: 0, agitation: 0 },
    calme: { calme: 0.55, bavardage: 0, agitation: 0 },
    bavardage: { calme: 0, bavardage: 0.8, agitation: 0 },
    agitation: { calme: 0, bavardage: 0.9, agitation: 0.85 }
  };
  let ac = null, master = null, buffers = {}, chargement = null, pret = false;
  let on = true, actuel = 'silence', alarmeSrc = null, alarmeGain = null;
  const couches = {};
  const reglages = { calme: 1, bavardage: 1, agitation: 1, general: 1 };
  const minuteries = [];

  function ensure() {
    if (!ac) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ac = new Ctx();
      master = ac.createGain();
      master.gain.value = on ? reglages.general : 0;
      master.connect(ac.destination);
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

  // Courbes de fondu à puissance constante (pas de creux de volume pendant le fondu)
  function courbe(entree) {
    const n = 64, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const t = i / (n - 1); c[i] = entree ? Math.sin(t * Math.PI / 2) : Math.cos(t * Math.PI / 2); }
    return c;
  }
  const FONDU_IN = courbe(true), FONDU_OUT = courbe(false);

  // Rejoue un buffer en boucle avec un fondu enchaîné de 3 s entre chaque passage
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
    minuteries.push(setInterval(planifier, 1000));
  }

  function construire() {
    const chat = buffers.chat;
    // Calme : étouffé et lointain
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 850; lp.Q.value = 0.5;
    couches.calme = ac.createGain(); couches.calme.gain.value = 0;
    lp.connect(couches.calme).connect(master);
    boucle(chat, lp, 0, 1);
    // Bavardage : tel quel
    couches.bavardage = ac.createGain(); couches.bavardage.gain.value = 0;
    couches.bavardage.connect(master);
    boucle(chat, couches.bavardage, 22, 1);
    // Agitation : deux copies décalées, l'une plus rapide, l'autre plus lente, plus brillantes
    const hs = ac.createBiquadFilter(); hs.type = 'highshelf'; hs.frequency.value = 2500; hs.gain.value = 5;
    couches.agitation = ac.createGain(); couches.agitation.gain.value = 0;
    hs.connect(couches.agitation).connect(master);
    boucle(chat, hs, 44, 1.07);
    boucle(chat, hs, 9, 0.94);
    // Alarme
    alarmeGain = ac.createGain(); alarmeGain.gain.value = 0; alarmeGain.connect(master);
    pret = true;
    appliquer(actuel, 0.05);
  }

  function appliquer(nom, tc) {
    actuel = nom;
    if (!pret) return;
    const p = PRESETS[nom];
    Object.keys(couches).forEach(k => {
      couches[k].gain.cancelScheduledValues(ac.currentTime);
      couches[k].gain.setTargetAtTime(p[k] * reglages[k], ac.currentTime, tc == null ? 0.4 : tc);
    });
  }

  // Compatibilité avec les scènes : un niveau numérique devient un preset
  function mur(v, tc) {
    const nom = v <= 0.001 ? 'silence' : v < 0.04 ? 'calme' : v < 0.15 ? 'bavardage' : 'agitation';
    appliquer(nom, tc);
  }

  function alarme(actif) {
    if (!pret) { charger().then(() => alarme(actif)); return; }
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

  return { ensure, appliquer, mur, alarme, regler, setOn, etat: () => (pret ? actuel : 'chargement') };
})();

// Branche les ambiances enregistrées sur le moteur de sons existant
if (typeof Audio8 !== 'undefined') {
  const ensure8 = Audio8.ensure, setOn8 = Audio8.setOn;
  Audio8.ensure = () => { ensure8(); Ambiance.ensure(); };
  Audio8.mur = (v, tc) => Ambiance.mur(v, tc);
  Audio8.setOn = v => { setOn8(v); Ambiance.setOn(v); };
}
