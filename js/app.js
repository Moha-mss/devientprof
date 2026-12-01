// Navigation entre les écrans, progression, chrono, modes flash et oral, options de confort.
(function () {
  const app = document.getElementById('app');
  let scene = null, timer = null;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const progres = () => store.get('ens-progres', {});
  const chronoOn = () => store.get('ens-chrono', false);
  const pref = (k, d) => store.get('ens-pref-' + k, d);
  const setPref = (k, v) => store.set('ens-pref-' + k, v);
  const anim = () => pref('anim', true);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const catNom = id => (CATEGORIES.find(c => c.id === id) || {}).nom || '';
  const parCat = id => SITUATIONS.filter(s => s.cat === id);
  const melanger = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const LETTRES = 'ABCD';

  // ---------------- Terrain (où j'enseigne) ----------------
  const TERRAINS = [['tous', 'Partout'], ['college', 'Collège'], ['lycee', 'Lycée général et techno'], ['pro', 'Lycée pro']];
  const terrain = () => pref('terrain', 'tous');
  function pourMoi(sit) {
    const t = terrain();
    if (t === 'tous') return true;
    const g = sit.tags.join(' ').toLowerCase();
    if (/tous niveaux/.test(g)) return true;
    if (t === 'college') return /collège|segpa|\b[3-6]e\b/.test(g);
    if (t === 'lycee') return /lycée(?! pro)|technologique|terminale/.test(g);
    return /lycée pro|cap|bac pro|agora|coiffure|esthétique|hôtellerie/.test(g);
  }
  // Choisit en priorité une situation non faite et adaptée au terrain
  function choisir(liste) {
    const p = progres();
    const groupes = [liste.filter(s => pourMoi(s) && !p[s.id]), liste.filter(s => !p[s.id]), liste.filter(pourMoi), liste];
    const g = groupes.find(x => x.length);
    return g[Math.floor(Math.random() * g.length)];
  }

  // ---------------- Sous-titres des sons ----------------
  const SOUS = {
    silence: 'Silence', silence_tendu: 'Silence tendu, puis chuchotements', chuchotement: 'Chuchotements', calme: 'Classe calme',
    bavardage: 'Bavardages', agitation: 'Classe agitée, éclats de voix',
    ring: "Sonnerie d'alerte", door: 'Une porte', scrape: 'Une chaise racle le sol', thump: 'Coups sur une table', notif: 'Notification de téléphone', sting: 'Moment de tension'
  };
  let sstTimer = null;
  function sousTitre(txt) {
    if (!pref('sst', true) || !txt) return;
    const el = document.getElementById('sst');
    if (!el) return;
    el.textContent = '[' + txt + ']';
    el.classList.add('visible');
    clearTimeout(sstTimer);
    sstTimer = setTimeout(() => el.classList.remove('visible'), 3200);
  }
  (function brancherSousTitres() {
    const j = Ambiance.jouer, al = Ambiance.alarme, pl = Audio8.play;
    Ambiance.jouer = function (n) { sousTitre(SOUS[n]); return j.apply(Ambiance, arguments); };
    Ambiance.alarme = function (on) { if (on) sousTitre('Alarme incendie'); return al.apply(Ambiance, arguments); };
    Audio8.play = function (n) { if (SOUS[n]) sousTitre(SOUS[n]); return pl.apply(Audio8, arguments); };
  })();

  function appliquerConfort() { document.body.classList.toggle('grand-texte', pref('grand', false)); }

  function nettoyer() {
    if (scene) { scene.stop(); scene = null; }
    if (timer) { clearInterval(timer); timer = null; }
    Ambiance.finir();
  }

  // Lance l'intro ; une fois la scène posée, l'ambiance baisse un peu pendant la lecture
  function jouerIntro(sit) {
    if (!scene) return;
    Ambiance.lecture(false);
    scene.play(sc => sit.intro(sc));
    scene.at(4500, () => Ambiance.lecture(true));
  }

  function boutonSon() {
    const on = Audio8.isOn();
    return '<button class="btn petit" id="son" aria-label="Activer ou couper le son">' + (on ? 'Son activé' : 'Son coupé') + '</button>';
  }
  function brancherSon() {
    const b = document.getElementById('son');
    if (!b) return;
    b.onclick = () => { Audio8.setOn(!Audio8.isOn()); b.textContent = Audio8.isOn() ? 'Son activé' : 'Son coupé'; };
  }

  // ---------------- Onglets ----------------
  function onglets(actif) {
    const o = [['train', "S'entraîner"], ['cours', 'Cours'], ['sources', 'Sources']];
    return '<nav class="onglets" aria-label="Sections du site">' + o.map(x =>
      '<button class="onglet' + (x[0] === actif ? ' actif' : '') + '" data-onglet="' + x[0] + '"' + (x[0] === actif ? ' aria-current="page"' : '') + '>' + x[1] + '</button>').join('') + '</nav>';
  }
  function brancherOnglets() {
    app.querySelectorAll('[data-onglet]').forEach(b => b.onclick = () => {
      const o = b.dataset.onglet;
      if (o === 'train') accueil(); else if (o === 'cours') cours(); else sources();
      window.scrollTo(0, 0);
    });
  }
  function enTete(actif) {
    return '<header class="haut"><h1 class="logo">En situation</h1><div class="haut-actions">' + boutonSon() +
      '<button class="btn petit" id="prog">Ma progression</button></div></header>' + onglets(actif);
  }
  function brancherEnTete() {
    brancherOnglets();
    brancherSon();
    document.getElementById('prog').onclick = bilan;
  }

  // ---------------- Accueil ----------------
  function accueil() {
    nettoyer();
    const p = progres();
    const cartes = CATEGORIES.map(c => {
      const liste = parCat(c.id);
      const faites = liste.filter(s => p[s.id]).length;
      const pourToi = liste.filter(pourMoi).length;
      const vide = liste.length === 0;
      return '<button class="carte' + (vide ? ' vide' : '') + '" data-cat="' + c.id + '"' + (vide ? ' disabled' : '') + '>' +
        '<span class="carte-nom">' + esc(c.nom) + '</span>' +
        '<span class="carte-compte">' + (vide ? 'Bientôt' : faites + '/' + liste.length) +
        (terrain() !== 'tous' && !vide ? '<span class="carte-pour"> · ' + pourToi + ' pour toi</span>' : '') + '</span></button>';
    }).join('');
    const opt = (id, label, on) => '<button class="opt' + (on ? ' on' : '') + '" data-opt="' + id + '" aria-pressed="' + on + '">' + label + '</button>';
    app.innerHTML = enTete('train') +
      '<p class="accroche">Entraîne-toi à réagir aux situations de classe, de la mise en route d\'un cours à l\'alarme incendie.</p>' +
      '<div class="terrain"><span>J\'enseigne :</span>' + TERRAINS.map(t => '<button class="filtre' + (terrain() === t[0] ? ' actif' : '') + '" data-terrain="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' +
      '<div class="barre-actions"><button class="btn principal" id="hasard">Situation au hasard</button>' +
      '<button class="btn" id="flash">Questions flash : qui contacter ?</button>' +
      '<button class="btn" id="oral">Mode oral de concours</button></div>' +
      '<label class="chrono-opt"><input type="checkbox" id="chrono"' + (chronoOn() ? ' checked' : '') + '> Mode chrono (30 s par situation)</label>' +
      '<div class="grille">' + cartes + '</div>' +
      '<div class="confort"><span>Confort :</span>' + opt('anim', 'Animations', anim()) + opt('grand', 'Texte plus grand', pref('grand', false)) + opt('sst', 'Sous-titres des sons', pref('sst', true)) + '</div>' +
      '<p class="note">Pas de son ? Vérifie le volume et, sur iPhone, le mode silencieux.</p>';
    brancherEnTete();
    document.getElementById('chrono').onchange = e => store.set('ens-chrono', e.target.checked);
    document.getElementById('hasard').onclick = () => situation(choisir(SITUATIONS).id);
    document.getElementById('flash').onclick = () => flash();
    document.getElementById('oral').onclick = () => oral();
    app.querySelectorAll('[data-terrain]').forEach(b => b.onclick = () => { setPref('terrain', b.dataset.terrain); accueil(); });
    app.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
      const k = b.dataset.opt, d = { anim: true, grand: false, sst: true }[k];
      setPref(k, !pref(k, d));
      appliquerConfort();
      accueil();
    });
    app.querySelectorAll('.carte[data-cat]').forEach(b => b.onclick = () => situation(choisir(parCat(b.dataset.cat)).id));
  }

  // ---------------- Dialogue écrit (animations coupées) ----------------
  function nomDe(sit, qui) {
    if (qui === 'prof') return 'Toi';
    if (qui === 'visiteur') return 'Adulte';
    return 'Élève';
  }
  function dialogueIntro(sit) {
    const l = (sit.scene && sit.scene.intro) || [];
    if (!l.length) return '';
    return '<div class="dialogue">' + l.map(x => '<p><b>' + nomDe(sit, x.qui) + ' :</b> « ' + esc(x.txt) + ' »</p>').join('') + '</div>';
  }

  // ---------------- Situation ----------------
  function situation(id) {
    nettoyer();
    const sit = SITUATIONS.find(s => s.id === id);
    const liste = parCat(sit.cat);
    const n = liste.indexOf(sit) + 1;
    const ordre = melanger(sit.choix);
    const aff = {};
    ordre.forEach((c, i) => { aff[c.k] = LETTRES[i]; });
    const scenePossible = anim() && sit.intro;
    app.innerHTML =
      '<header class="haut"><button class="btn petit" id="retour">Retour</button>' +
      '<span class="fil">' + esc(catNom(sit.cat)) + ' · Situation ' + n + '/' + liste.length + '</span>' +
      '<div class="haut-actions"><span class="chrono" id="chronoAff" hidden></span>' + boutonSon() + '</div></header>' +
      '<div class="tags">' + sit.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' +
      (scenePossible ? '<div class="scene"><canvas id="cv"></canvas><div id="bulles"></div></div><p id="sst" class="sst" aria-live="polite"></p>' +
        '<button class="btn petit" id="lancer">Lancer la scène avec le son</button>' : dialogueIntro(sit)) +
      '<p class="texte">' + esc(sit.texte) + '</p>' +
      '<p class="question">Que fais-tu ?</p>' +
      '<div id="choix">' + ordre.map(c => '<button class="choix" data-k="' + c.k + '"><b>' + aff[c.k] + '.</b> ' + esc(c.t) + '</button>').join('') + '</div>' +
      '<div id="retourCorr"></div>';
    brancherSon();
    document.getElementById('retour').onclick = accueil;
    if (scenePossible) {
      scene = new Scene(document.getElementById('cv'), document.getElementById('bulles'));
      scene.load(sit);
      jouerIntro(sit);
      document.getElementById('lancer').onclick = () => { Audio8.ensure(); jouerIntro(sit); };
    }
    app.querySelectorAll('.choix').forEach(b => b.onclick = () => repondre(sit, b.dataset.k, aff));

    if (chronoOn()) {
      let reste = 30;
      const a = document.getElementById('chronoAff');
      a.hidden = false; a.textContent = reste + ' s';
      timer = setInterval(() => {
        reste--; a.textContent = reste + ' s';
        if (reste <= 15) Ambiance.setTension((15 - reste) / 15);
        if (reste <= 5) a.classList.add('urgent');
        if (reste <= 0) { clearInterval(timer); timer = null; repondre(sit, null, aff); }
      }, 1000);
    }
  }

  function repondre(sit, k, aff) {
    Audio8.ensure();
    if (timer) { clearInterval(timer); timer = null; const a = document.getElementById('chronoAff'); if (a) a.hidden = true; }
    const meilleur = sit.choix.find(c => c.v === 'pertinent');
    const c = k ? sit.choix.find(x => x.k === k) : null;
    app.querySelectorAll('.choix').forEach(b => {
      const x = sit.choix.find(y => y.k === b.dataset.k);
      b.classList.remove('sel', 'sel-ok', 'sel-mid', 'sel-ko', 'attendue');
      if (b.dataset.k === k) b.classList.add('sel', 'sel-' + VERDICTS[x.v].cls);
      else if (x.v === 'pertinent') b.classList.add('attendue');
    });
    Ambiance.lecture(false);
    Ambiance.setTension(0);
    if (c && scene) {
      scene.play(sc => sit.issues[k].call(sit, sc));
      scene.ambiance(ambianceApresChoix(sit, k), 600);
    } else if (!c) {
      Ambiance.jouer('silence_tendu');
    }
    const v = VERDICTS[c ? c.v : 'eviter'];
    if (scene) scene.at(2600, () => Audio8.play(v.son)); else Audio8.play(v.son);

    const p = progres();
    p[sit.id] = { k: k, v: c ? c.v : 'temps' };
    store.set('ens-progres', p);

    const G = sit.grille;
    const lignes = [['Valeurs en jeu', G.valeurs], ['Cadre', G.cadre], ['Action immédiate', G.immediat], ['À moyen terme', G.moyen], ['Acteurs', G.acteurs], ['Prévention', G.prevention]];
    const autres = sit.choix.filter(x => x.k !== k).sort((a, b) => aff[a.k] < aff[b.k] ? -1 : 1).map(x =>
      '<li><b>' + aff[x.k] + '</b> <span class="verdict ' + VERDICTS[x.v].cls + '">' + VERDICTS[x.v].label + '</span> ' + esc(x.fb) + '</li>').join('');
    const liste = parCat(sit.cat);
    const suiv = liste[liste.indexOf(sit) + 1];
    const rep = !scene && c && sit.scene && sit.scene.repliques && sit.scene.repliques[k];
    const fiche = ficheDe(sit);

    document.getElementById('retourCorr').innerHTML =
      (rep ? '<div class="dialogue"><p><b>Toi :</b> « ' + esc(rep.p) + ' »</p>' + (rep.r ? '<p><b>' + nomDe(sit, rep.qui || (sit.scene.cible != null ? 'cible' : 'visiteur')) + ' :</b> « ' + esc(rep.r) + ' »</p>' : '') + '</div>' : '') +
      '<div class="corr">' +
      (c ? '<div class="corr-tete"><span>Ton choix : ' + aff[k] + '</span><span class="verdict ' + v.cls + '">' + v.label + '</span></div><p>' + esc(c.fb) + '</p>'
         : '<div class="corr-tete"><span>Temps écoulé</span><span class="verdict ko">Pas de réponse</span></div><p>En situation réelle aussi, il faut décider vite. Voici la réponse attendue.</p>') +
      (c && c.v === 'pertinent' ? '' : '<p class="discret">La réponse pertinente était ' + aff[meilleur.k] + ' : ' + esc(meilleur.fb) + '</p>') +
      '<details><summary>Voir l\'analyse complète</summary>' +
      lignes.map(l => '<p><b>' + l[0] + ' :</b> ' + esc(l[1]) + '</p>').join('') +
      '<p class="sous">Les autres réponses</p><ul>' + autres + '</ul>' +
      '<p class="source">Source : ' + esc(sit.source) + '</p></details>' +
      '<div class="corr-actions">' +
      (sit.suite ? '<button class="btn petit principal" id="ensuite">Et ensuite ?</button>' : '') +
      '<button class="btn petit" id="rejouer">Rejouer la situation</button>' +
      (suiv ? '<button class="btn petit" id="suivante">Situation suivante</button>' : '') +
      (fiche ? '<button class="btn petit" id="versCours">Fiche de cours : ' + esc(fiche.titre) + '</button>' : '') +
      '<button class="btn petit" id="cats">Retour aux catégories</button></div></div><div id="suite"></div>';
    document.getElementById('rejouer').onclick = () => situation(sit.id);
    document.getElementById('cats').onclick = accueil;
    if (fiche) document.getElementById('versCours').onclick = () => cours(fiche.id);
    if (suiv) document.getElementById('suivante').onclick = () => { situation(suiv.id); window.scrollTo(0, 0); };
    if (sit.suite) document.getElementById('ensuite').onclick = () => suite(sit);
    document.getElementById('retourCorr').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Deuxième étape d'une situation en plusieurs temps
  function suite(sit) {
    const s = sit.suite, zone = document.getElementById('suite');
    const b0 = document.getElementById('ensuite');
    if (b0) b0.remove();
    const ordre = melanger(s.choix), aff = {};
    ordre.forEach((c, i) => { aff[c.k] = LETTRES[i]; });
    zone.innerHTML = '<div class="etape"><p class="etape-titre">Et ensuite ?</p><p class="texte">' + esc(s.t) + '</p>' +
      ordre.map(c => '<button class="choix" data-k2="' + c.k + '"><b>' + aff[c.k] + '.</b> ' + esc(c.t) + '</button>').join('') + '<div id="corr2"></div></div>';
    zone.querySelectorAll('[data-k2]').forEach(b => b.onclick = () => {
      const c = s.choix.find(x => x.k === b.dataset.k2), v = VERDICTS[c.v];
      zone.querySelectorAll('[data-k2]').forEach(x => {
        const y = s.choix.find(z => z.k === x.dataset.k2);
        x.classList.remove('sel', 'sel-ok', 'sel-mid', 'sel-ko', 'attendue');
        if (x === b) x.classList.add('sel', 'sel-' + VERDICTS[y.v].cls); else if (y.v === 'pertinent') x.classList.add('attendue');
      });
      Audio8.play(v.son);
      const bon = s.choix.find(x => x.v === 'pertinent');
      document.getElementById('corr2').innerHTML = '<div class="corr"><div class="corr-tete"><span>Ton choix : ' + aff[c.k] + '</span><span class="verdict ' + v.cls + '">' + v.label + '</span></div><p>' + esc(c.fb) + '</p>' +
        (c.v === 'pertinent' ? '' : '<p class="discret">La réponse pertinente était ' + aff[bon.k] + ' : ' + esc(bon.fb) + '</p>') + '</div>';
    });
    zone.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------------- Questions flash ----------------
  function flash() {
    nettoyer();
    const serie = melanger(FLASH).slice(0, 10);
    let i = 0, score = 0;
    const record = store.get('ens-flash-record', 0);
    function question() {
      const f = serie[i];
      const ordre = melanger(f.c.map((t, j) => ({ t: t, j: j })));
      app.innerHTML =
        '<header class="haut"><button class="btn petit" id="retour">Retour</button><span class="fil">Questions flash · ' + (i + 1) + '/' + serie.length + '</span><span class="chrono">' + score + ' pt</span></header>' +
        '<div class="flash-carte"><p class="flash-q">Qui contacter ?</p><p class="texte">' + esc(f.q) + '</p>' +
        ordre.map((o, k) => '<button class="choix" data-j="' + o.j + '"><b>' + LETTRES[k] + '.</b> ' + esc(o.t) + '</button>').join('') +
        '<div id="flashCorr"></div></div>';
      document.getElementById('retour').onclick = accueil;
      app.querySelectorAll('[data-j]').forEach(b => b.onclick = () => {
        if (app.querySelector('.choix.sel')) return;
        const j = +b.dataset.j, ok = j === f.r;
        if (ok) score++;
        Audio8.ensure(); Audio8.play(ok ? 'win' : 'lose');
        app.querySelectorAll('[data-j]').forEach(x => {
          if (x === b) x.classList.add('sel', ok ? 'sel-ok' : 'sel-ko');
          else if (+x.dataset.j === f.r) x.classList.add('attendue');
        });
        document.getElementById('flashCorr').innerHTML = '<div class="corr"><div class="corr-tete"><span class="verdict ' + (ok ? 'ok' : 'ko') + '">' + (ok ? 'Bonne réponse' : 'Pas tout à fait') + '</span></div><p>' + esc(f.fb) + '</p>' +
          '<div class="corr-actions"><button class="btn petit principal" id="flashSuite">' + (i < serie.length - 1 ? 'Question suivante' : 'Voir mon score') + '</button></div></div>';
        document.getElementById('flashSuite').onclick = () => { i++; if (i < serie.length) question(); else fin(); };
      });
    }
    function fin() {
      if (score > record) store.set('ens-flash-record', score);
      app.innerHTML =
        '<header class="haut"><button class="btn petit" id="retour">Retour</button><span class="fil">Questions flash</span><span></span></header>' +
        '<div class="stats"><div class="stat"><span>Ton score</span><b>' + score + '/' + serie.length + '</b></div>' +
        '<div class="stat"><span>Ton record</span><b>' + Math.max(score, record) + '/' + serie.length + '</b></div></div>' +
        '<div class="corr-actions" style="margin-top:1rem"><button class="btn principal" id="encore">Nouvelle série</button><button class="btn" id="voirCours">Revoir la fiche Les acteurs</button></div>';
      document.getElementById('retour').onclick = accueil;
      document.getElementById('encore').onclick = flash;
      document.getElementById('voirCours').onclick = () => cours('acteurs');
    }
    question();
  }

  // ---------------- Mode oral de concours ----------------
  function oral() {
    nettoyer();
    const sit = choisir(SITUATIONS);
    const scenePossible = anim() && sit.intro;
    let reste = 120;
    app.innerHTML =
      '<header class="haut"><button class="btn petit" id="retour">Retour</button><span class="fil">Mode oral · ' + esc(catNom(sit.cat)) + '</span>' +
      '<div class="haut-actions"><span class="chrono" id="oralChrono">2:00</span>' + boutonSon() + '</div></header>' +
      '<p class="discret">Comme à l\'entretien avec le jury : prends deux minutes pour formuler ta réponse (à voix haute ou par écrit), sans voir de propositions. Pense aux valeurs, au cadre, à l\'action immédiate, aux suites, aux acteurs et à la prévention.</p>' +
      (scenePossible ? '<div class="scene"><canvas id="cv"></canvas><div id="bulles"></div></div><p id="sst" class="sst" aria-live="polite"></p>' : dialogueIntro(sit)) +
      '<p class="texte">' + esc(sit.texte) + '</p>' +
      '<textarea id="oralTexte" class="oral-zone" rows="6" placeholder="Ta réponse (facultatif)"></textarea>' +
      '<div class="corr-actions"><button class="btn principal" id="oralFin">J\'ai fini, voir la grille</button><button class="btn" id="oralAutre">Autre situation</button></div>' +
      '<div id="oralGrille"></div>';
    brancherSon();
    document.getElementById('retour').onclick = accueil;
    document.getElementById('oralAutre').onclick = oral;
    if (scenePossible) {
      scene = new Scene(document.getElementById('cv'), document.getElementById('bulles'));
      scene.load(sit);
      jouerIntro(sit);
    }
    const aff = document.getElementById('oralChrono');
    timer = setInterval(() => {
      reste--;
      aff.textContent = Math.floor(reste / 60) + ':' + String(reste % 60).padStart(2, '0');
      if (reste <= 20) aff.classList.add('urgent');
      if (reste <= 0) { clearInterval(timer); timer = null; grille(); }
    }, 1000);
    function grille() {
      if (timer) { clearInterval(timer); timer = null; }
      const fin = document.getElementById('oralFin');
      if (fin) fin.remove();
      const G = sit.grille;
      const L = [['Valeurs en jeu', G.valeurs], ['Cadre', G.cadre], ['Action immédiate', G.immediat], ['À moyen terme', G.moyen], ['Acteurs', G.acteurs], ['Prévention', G.prevention]];
      const bon = sit.choix.find(c => c.v === 'pertinent');
      document.getElementById('oralGrille').innerHTML = '<div class="corr"><p class="sous">Coche ce que tu as pensé à dire</p>' +
        L.map((l, i) => '<label class="coche"><input type="checkbox" data-g="' + i + '"><span><b>' + l[0] + ' :</b> ' + esc(l[1]) + '</span></label>').join('') +
        '<p class="oral-score" id="oralScore">0/6</p>' +
        '<p class="sous">Une réponse attendue</p><p>' + esc(bon.t) + '</p><p class="discret">' + esc(bon.fb) + '</p>' +
        '<div class="corr-actions"><button class="btn petit" id="oralSit">Faire la situation avec les propositions</button><button class="btn petit principal" id="oralAutre2">Autre situation</button></div></div>';
      const maj = () => { document.getElementById('oralScore').textContent = app.querySelectorAll('[data-g]:checked').length + '/6'; };
      app.querySelectorAll('[data-g]').forEach(x => x.onchange = maj);
      document.getElementById('oralSit').onclick = () => situation(sit.id);
      document.getElementById('oralAutre2').onclick = oral;
      document.getElementById('oralGrille').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.getElementById('oralFin').onclick = grille;
  }

  // ---------------- Cours ----------------
  const ficheDe = sit => COURS.find(f => (f.cats || []).includes(sit.cat) || (f.liees || []).includes(sit.id));
  const lienSit = s => '<li><button class="lien" data-sit="' + s.id + '">' + esc(s.titre) + '</button> <span class="discret">' + esc(catNom(s.cat)) + '</span></li>';
  function brancherLiensSit() {
    app.querySelectorAll('[data-sit]').forEach(b => b.onclick = () => { situation(b.dataset.sit); window.scrollTo(0, 0); });
  }
  const liens = t => '<ul class="textes">' + t.map(x => '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>').join('') + '</ul>';
  function tableau(t) {
    if (!t) return '';
    return '<h3>' + esc(t.titre) + '</h3><div class="tableau-cadre"><table class="tableau"><thead><tr>' + t.entetes.map(e => '<th>' + esc(e) + '</th>').join('') + '</tr></thead><tbody>' +
      t.lignes.map(l => '<tr>' + l.map((c, i) => i ? '<td>' + esc(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>' +
      (t.note ? '<p class="discret">' + esc(t.note) + '</p>' : '');
  }

  function cours(id) {
    nettoyer();
    const i = Math.max(0, COURS.findIndex(f => f.id === id));
    const f = COURS[i];
    const liees = SITUATIONS.filter(s => (f.cats || []).includes(s.cat) || (f.liees || []).includes(s.id));
    const encadre = (cls, titre, l) => l && l.length ? '<div class="encadre ' + cls + '"><p class="encadre-titre">' + titre + '</p><ul>' + l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' : '';
    const sommaire = COURS.map((c, k) => '<button class="som' + (k === i ? ' actif' : '') + '" data-fiche="' + c.id + '"><span class="som-num">' + (k + 1) + '</span>' + esc(c.titre) + '</button>').join('');
    app.innerHTML = enTete('cours') +
      '<div class="cours">' +
      '<nav class="sommaire" aria-label="Fiches de cours">' + sommaire + '</nav>' +
      '<article class="fiche">' +
      '<p class="fiche-num">Fiche ' + (i + 1) + ' sur ' + COURS.length + ' · mise à jour : ' + COURS_MAJ + '</p>' +
      '<h2 class="fiche-titre">' + esc(f.titre) + '</h2>' +
      '<div class="essentiel"><p class="encadre-titre">L\'essentiel</p><p>' + esc(f.essentiel) + '</p></div>' +
      (f.visuel ? '<div class="visuel-cadre">' + VISUELS[f.visuel]() + '</div>' : '') +
      f.sections.map(sec => '<h3>' + esc(sec.t) + '</h3><ul class="liste">' + sec.l.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>').join('') +
      tableau(f.tableau) +
      encadre('nouveau', 'Nouveau ces deux dernières années', f.nouveau) +
      encadre('averifier', 'À vérifier : en cours d\'évolution', f.enCours) +
      '<h3>Textes de référence</h3>' + liens(f.textes) +
      (liees.length ? '<details class="liees"><summary>S\'entraîner : ' + liees.length + ' situation' + (liees.length > 1 ? 's' : '') + ' liée' + (liees.length > 1 ? 's' : '') + '</summary><ul class="arefaire">' + liees.map(lienSit).join('') + '</ul></details>' : '') +
      '<div class="corr-actions fiche-nav">' +
      (i > 0 ? '<button class="btn petit" data-fiche="' + COURS[i - 1].id + '">Fiche précédente</button>' : '') +
      (i < COURS.length - 1 ? '<button class="btn petit" data-fiche="' + COURS[i + 1].id + '">Fiche suivante : ' + esc(COURS[i + 1].titre) + '</button>' : '') +
      '</div></article></div>';
    brancherEnTete();
    brancherLiensSit();
    app.querySelectorAll('[data-fiche]').forEach(b => b.onclick = () => { cours(b.dataset.fiche); window.scrollTo(0, 0); });
  }

  // ---------------- Sources ----------------
  function sources(filtre) {
    nettoyer();
    filtre = filtre || 'tout';
    const groupes = {};
    SITUATIONS.forEach(s => { (groupes[s.source] = groupes[s.source] || []).push(s); });
    const estCree = src => /^Cas créé/.test(src);
    const cles = Object.keys(groupes).filter(k => filtre === 'tout' || (filtre === 'cree' ? estCree(k) : !estCree(k)))
      .sort((a, b) => (estCree(a) - estCree(b)) || groupes[b].length - groupes[a].length);
    const nJury = SITUATIONS.filter(s => !estCree(s.source)).length;
    const f = (id, nom) => '<button class="filtre' + (filtre === id ? ' actif' : '') + '" data-filtre="' + id + '">' + nom + '</button>';
    app.innerHTML = enTete('sources') +
      '<p class="accroche">D\'où viennent les ' + SITUATIONS.length + ' situations : ' + nJury + ' sont tirées ou adaptées des rapports de jury et des sujets officiels des concours, ' + (SITUATIONS.length - nJury) + ' ont été créées et vérifiées avec la veille réglementaire.</p>' +
      '<div class="filtres">' + f('tout', 'Toutes') + f('jury', 'Rapports de jury et concours') + f('cree', 'Cas créés') + '</div>' +
      cles.map(k => '<details class="source-bloc"><summary><span>' + esc(k) + '</span><span class="source-n">' + groupes[k].length + '</span></summary><ul class="arefaire">' + groupes[k].map(lienSit).join('') + '</ul></details>').join('') +
      '<h2>Textes officiels cités</h2>' + liens(TEXTES_OFFICIELS) +
      '<h2>Méthode</h2><ul class="liste">' +
      '<li>Priorité aux sources officielles : Légifrance, Bulletin officiel, education.gouv.fr, Éduscol, IH2EF.</li>' +
      '<li>Au moins deux sources concordantes par règle ; la presse sert seulement à repérer un changement.</li>' +
      '<li>Ce qui est encore en discussion est signalé « À vérifier » dans les fiches de cours.</li>' +
      '<li>Les réponses proposées sont rédigées à partir des attendus et des erreurs fréquentes décrits par les jurys : ce ne sont pas des réponses réelles de candidats.</li>' +
      '<li>Dernière vérification : ' + COURS_MAJ + '. À relire à chaque rentrée.</li></ul>';
    brancherEnTete();
    brancherLiensSit();
    app.querySelectorAll('[data-filtre]').forEach(b => b.onclick = () => sources(b.dataset.filtre));
  }

  // ---------------- Bilan ----------------
  function bilan() {
    nettoyer();
    const p = progres();
    const faites = SITUATIONS.filter(s => p[s.id]);
    const reussies = faites.filter(s => p[s.id].v === 'pertinent');
    const lignes = CATEGORIES.filter(c => parCat(c.id).length).map(c => {
      const l = parCat(c.id);
      const ok = l.filter(s => p[s.id] && p[s.id].v === 'pertinent').length;
      const pct = Math.round(ok / l.length * 100);
      return '<div class="ligne-bilan"><span>' + esc(c.nom) + '</span><div class="jauge"><div style="width:' + pct + '%"></div></div><span>' + ok + '/' + l.length + '</span></div>';
    }).join('');
    const arefaire = faites.filter(s => p[s.id].v !== 'pertinent');
    app.innerHTML =
      '<header class="haut"><button class="btn petit" id="retour">Retour</button><span class="fil">Ma progression</span><span></span></header>' +
      '<div class="stats"><div class="stat"><span>Situations faites</span><b>' + faites.length + '/' + SITUATIONS.length + '</b></div>' +
      '<div class="stat"><span>Réponses pertinentes</span><b>' + reussies.length + '</b></div>' +
      '<div class="stat"><span>Record en questions flash</span><b>' + store.get('ens-flash-record', 0) + '/10</b></div></div>' +
      '<h2>Par catégorie</h2>' + lignes +
      '<h2>À refaire</h2>' + (arefaire.length ? '<ul class="arefaire">' + arefaire.map(s => '<li><button class="lien" data-id="' + s.id + '">' + esc(s.titre) + '</button></li>').join('') + '</ul>' : '<p class="discret">Rien pour l\'instant.</p>') +
      '<button class="btn petit" id="raz">Remettre la progression à zéro</button>';
    document.getElementById('retour').onclick = accueil;
    app.querySelectorAll('.lien').forEach(b => b.onclick = () => situation(b.dataset.id));
    const raz = document.getElementById('raz');
    raz.onclick = () => {
      if (raz.dataset.ok) { store.set('ens-progres', {}); bilan(); return; }
      raz.dataset.ok = '1'; raz.textContent = 'Clique encore pour confirmer';
    };
  }

  if (typeof appliquerRevisions === 'function') appliquerRevisions();
  SITUATIONS.forEach(s => MES.preparer(s));
  appliquerConfort();
  accueil();
})();
