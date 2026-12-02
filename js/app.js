// Devient prof : navigation, progression, modes flash et oral, réglages, cours, sources.
(function () {
  const app = document.getElementById('app');
  const pied = document.getElementById('pied');
  let scene = null, timer = null;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const progres = () => store.get('ens-progres', {});
  const pref = (k, d) => store.get('ens-pref-' + k, d);
  const setPref = (k, v) => store.set('ens-pref-' + k, v);
  const mouvementReduit = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const anim = () => pref('anim', !mouvementReduit());
  const chronoOn = () => store.get('ens-chrono', false);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = s => (typeof sigles === 'function' ? sigles(esc(s)) : esc(s));
  const catNom = id => (CATEGORIES.find(c => c.id === id) || {}).nom || '';
  const parCat = id => SITUATIONS.filter(s => s.cat === id);
  const melanger = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const VERD = v => VERDICTS[v] || VERDICTS.eviter;
  const LETTRES = 'ABCD';

  // ---------------- Pixel art (logo, scène d'accueil, icônes) ----------------
  function pixels(w, h, rects, cls, label) {
    return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges"' + (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + '>' +
      rects.map(r => '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + r[4] + '"/>').join('') + '</svg>';
  }
  const logoPixel = () => pixels(16, 16, [
    [0, 0, 16, 16, '#EBF3F9'], [2, 2, 12, 7, '#1B4965'], [3, 3, 10, 5, '#2f5a3a'], [4, 4, 5, 1, '#e8efe6'], [4, 6, 7, 1, '#e8efe6'],
    [6, 10, 4, 3, '#f2c9a0'], [6, 10, 4, 1, '#3b2b20'], [5, 13, 6, 3, '#A62639']
  ], 'logo-pixel');
  function miniScene() {
    const r = [[0, 0, 80, 50, '#cdbf9f'], [0, 11, 80, 39, '#ddd3c2'], [6, 2, 28, 8, '#9a9a94'], [7, 3, 26, 6, '#f4f4ef'], [9, 5, 14, 1, '#2f4fa0'], [9, 7, 9, 1, '#c0392b'],
      [60, 2, 14, 7, '#8a6b45'], [61, 3, 12, 5, '#a9d3ea'], [10, 13, 4, 4, '#f2c9a0'], [10, 13, 4, 1, '#3b2b20'], [9, 17, 6, 6, '#1B4965']];
    [[14, 30], [34, 30], [54, 30], [14, 42], [34, 42], [54, 42]].forEach(([x, y], i) => {
      const t = ['#e24b4a', '#378add', '#3aa35a', '#f0b429', '#8e44ad', '#d85a30'][i];
      r.push([x + 2, y - 6, 4, 4, '#f2c9a0'], [x + 2, y - 6, 4, 1, i % 2 ? '#6b4226' : '#2b2b2b'], [x + 1, y - 2, 6, 3, t], [x - 1, y + 1, 14, 3, '#9b7650']);
    });
    return pixels(80, 50, r, 'hero-scene');
  }
  const ICONES = {
    situation: [[0, 0, 16, 16, '#EBF3F9'], [2, 3, 12, 7, '#1B4965'], [3, 4, 10, 5, '#a9d3ea'], [5, 11, 6, 2, '#1B4965'], [3, 13, 10, 1, '#1B4965']],
    flash: [[0, 0, 16, 16, '#EBF3F9'], [8, 1, 3, 3, '#A62639'], [6, 4, 3, 3, '#A62639'], [4, 7, 8, 2, '#A62639'], [8, 9, 3, 3, '#A62639'], [6, 12, 3, 3, '#A62639']],
    oral: [[0, 0, 16, 16, '#EBF3F9'], [6, 2, 4, 7, '#1B4965'], [4, 7, 1, 3, '#1B4965'], [11, 7, 1, 3, '#1B4965'], [5, 10, 6, 1, '#1B4965'], [7, 11, 2, 3, '#1B4965'], [5, 14, 6, 1, '#1B4965']]
  };
  const icone = n => pixels(16, 16, ICONES[n], 'carte-icone');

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
  // Priorité : non faite et adaptée au terrain, puis non faite, puis adaptée, puis n'importe laquelle
  function choisir(liste) {
    if (!liste || !liste.length) return null;
    const p = progres();
    const groupes = [liste.filter(s => pourMoi(s) && !p[s.id]), liste.filter(s => !p[s.id]), liste.filter(pourMoi), liste];
    const g = groupes.find(x => x.length);
    return g[Math.floor(Math.random() * g.length)];
  }
  const aRevoir = () => { const p = progres(); return SITUATIONS.filter(s => p[s.id] && p[s.id].v !== 'pertinent'); };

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
  function haut() { window.scrollTo(0, 0); }

  function jouerIntro(sit) {
    if (!scene) return;
    Ambiance.lecture(false);
    scene.play(sc => sit.intro(sc));
    scene.at(4500, () => Ambiance.lecture(true));
  }

  // ---------------- En-tête, réglages, menu, fil d'Ariane ----------------
  function enTete(actif, fil) {
    const o = [['train', "S'entraîner"], ['cours', 'Cours'], ['sources', 'Sources']];
    const bascule = (id, label, on) => '<label class="bascule"><input type="checkbox" data-reglage="' + id + '"' + (on ? ' checked' : '') + '> ' + label + '</label>';
    return '<header class="entete"><div class="marque">' + logoPixel() +
      '<div><p class="logo">En situation</p><p class="sous-titre">S\'entraîner aux situations de classe</p></div></div>' +
      '<div class="haut-actions"><button class="btn petit" id="reglagesBtn" aria-expanded="false" aria-controls="reglages">Réglages</button>' +
      '<button class="btn petit" id="prog">Mes progrès</button></div></header>' +
      '<div class="panneau" id="reglages" hidden><p class="panneau-titre">Affichage et son</p>' +
      bascule('son', 'Son', Audio8.isOn()) + bascule('anim', 'Animations', anim()) + bascule('grand', 'Texte plus grand', pref('grand', false)) +
      bascule('sst', 'Sous-titres des sons', pref('sst', true)) + bascule('chrono', 'Mode chrono (30 s par situation)', chronoOn()) + '</div>' +
      '<nav class="onglets" aria-label="Sections du site">' + o.map(x =>
        '<button class="onglet' + (x[0] === actif ? ' actif' : '') + '" data-onglet="' + x[0] + '"' + (x[0] === actif ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '</button>').join('') + '</nav>' +
      (fil ? '<nav class="ariane" aria-label="Fil d\'Ariane"><ol>' + fil.map((f, i) =>
        i === fil.length - 1 ? '<li><span aria-current="page">' + esc(f[0]) + '</span></li>' : '<li><button data-ariane="' + i + '">' + esc(f[0]) + '</button></li>').join('') + '</ol></nav>' : '');
  }
  function brancherEnTete(fil, rafraichir) {
    app.querySelectorAll('[data-onglet]').forEach(b => b.onclick = () => {
      const o = b.dataset.onglet;
      if (o === 'train') accueil(); else if (o === 'cours') cours(); else sources();
      haut();
    });
    document.getElementById('prog').onclick = () => { bilan(); haut(); };
    const rb = document.getElementById('reglagesBtn'), pan = document.getElementById('reglages');
    rb.onclick = () => { const ouvert = pan.hidden; pan.hidden = !ouvert; rb.setAttribute('aria-expanded', String(ouvert)); };
    pan.querySelectorAll('[data-reglage]').forEach(c => c.onchange = () => {
      const k = c.dataset.reglage, v = c.checked;
      if (k === 'son') { Audio8.ensure(); Audio8.setOn(v); }
      else if (k === 'chrono') store.set('ens-chrono', v);
      else setPref(k, v);
      appliquerConfort();
      if ((k === 'anim' || k === 'chrono') && rafraichir) rafraichir();
    });
    if (fil) app.querySelectorAll('[data-ariane]').forEach(b => b.onclick = () => { fil[+b.dataset.ariane][1](); haut(); });
  }

  // ---------------- Pied de page ----------------
  function renderPied() {
    if (!pied) return;
    pied.innerHTML = '<div class="pied-inner"><div class="pied-liens">' +
      '<button data-pied="cours">Cours</button><button data-pied="sources">Sources</button><button data-pied="methode">Méthode</button>' +
      '<button data-pied="nouveau">Ce qui a changé</button><button data-pied="imprimer">Imprimer les fiches</button></div>' +
      '<p>Outil d\'entraînement indépendant, non officiel, non affilié au ministère de l\'Éducation nationale.</p>' +
      '<p>Contenus vérifiés : ' + esc(COURS_MAJ) + '. Les réponses proposées s\'appuient sur les attendus des jurys ; ce ne sont pas des réponses de candidats.</p></div>';
    pied.querySelectorAll('[data-pied]').forEach(b => b.onclick = () => {
      const k = b.dataset.pied;
      if (k === 'cours') cours(); else if (k === 'sources') sources(); else if (k === 'methode') sources('tout', true);
      else if (k === 'nouveau') nouveautes(); else imprimer();
      haut();
    });
  }

  // ---------------- Accueil ----------------
  function accueil() {
    nettoyer();
    const p = progres();
    const faites = SITUATIONS.filter(s => p[s.id]).length;
    const reussies = SITUATIONS.filter(s => p[s.id] && p[s.id].v === 'pertinent').length;
    const pct = Math.round(faites / SITUATIONS.length * 100);
    const revoir = aRevoir();
    const cartesThemes = CATEGORIES.map(c => {
      const liste = parCat(c.id);
      const f = liste.filter(s => p[s.id]).length;
      const vide = liste.length === 0;
      const pourToi = liste.filter(pourMoi).length;
      return '<button class="carte' + (vide ? ' vide' : '') + '" data-cat="' + c.id + '"' + (vide ? ' disabled' : '') + '>' +
        '<span class="carte-nom">' + esc(c.nom) + '</span>' +
        '<span class="carte-compte">' + (vide ? 'Bientôt' : f + '/' + liste.length + ' faites') +
        (terrain() !== 'tous' && !vide ? '<span class="carte-pour"> · ' + pourToi + ' pour toi</span>' : '') + '</span>' +
        '<span class="jauge-mini" aria-hidden="true"><div style="width:' + (vide ? 0 : Math.round(f / liste.length * 100)) + '%"></div></span></button>';
    }).join('');
    const facon = (id, ic, nom, desc) => '<button class="carte" id="' + id + '">' + icone(ic) + '<span class="carte-nom">' + nom + '</span><span class="carte-desc">' + desc + '</span><span class="carte-lien">Commencer ›</span></button>';
    app.innerHTML = enTete('train') +
      '<section class="hero"><div><h2>' + (faites ? 'Reprendre mon entraînement' : 'Commencer à s\'entraîner') + '</h2>' +
      '<p>' + faites + '/' + SITUATIONS.length + ' situations faites · ' + reussies + ' réussies · ' + COURS.length + ' fiches de cours</p>' +
      '<div class="jauge-grande" role="progressbar" aria-label="Situations faites" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div>' +
      '<button class="btn principal" id="continuer">' + (faites ? 'Continuer' : 'Commencer') + '</button></div>' + miniScene() + '</section>' +
      '<div class="terrain" role="group" aria-label="J\'enseigne"><span>J\'enseigne :</span>' + TERRAINS.map(t => '<button class="filtre' + (terrain() === t[0] ? ' actif' : '') + '" data-terrain="' + t[0] + '" aria-pressed="' + (terrain() === t[0]) + '">' + t[1] + '</button>').join('') + '</div>' +
      '<div class="carnet">' + (revoir.length
        ? '<p><b>À revoir :</b> ' + revoir.length + ' situation' + (revoir.length > 1 ? 's' : '') + ' ratée' + (revoir.length > 1 ? 's' : '') + '</p><button class="btn petit" id="revoir">Revoir</button>'
        : '<p><b>À revoir :</b> rien pour l\'instant. Les situations ratées apparaîtront ici.</p>') + '</div>' +
      '<h2>Trois façons de s\'entraîner</h2><div class="grille">' +
      facon('modeSit', 'situation', 'Mises en situation', 'Une scène, quatre réponses, une correction détaillée.') +
      facon('flash', 'flash', 'Questions flash', 'Qui contacter ? Dix questions rapides.') +
      facon('oral', 'oral', 'Mode oral', 'Deux minutes pour répondre, puis la grille du jury.') + '</div>' +
      '<div class="themes-tete"><h2>Les thèmes</h2></div><div class="grille">' + cartesThemes + '</div>' +
      '<button class="retenir" id="retenir"><b>À retenir :</b> ce qui a changé en 2025 et 2026 (téléphone au lycée, 3018, EVARS, PAS, textes de discipline) ›</button>';
    brancherEnTete(null, accueil);
    const derniere = () => {
      const d = SITUATIONS.find(s => s.id === store.get('ens-derniere', ''));
      return choisir(d ? parCat(d.cat) : SITUATIONS) || choisir(SITUATIONS);
    };
    document.getElementById('continuer').onclick = () => { const s = derniere(); if (s) situation(s.id); haut(); };
    const rv = document.getElementById('revoir');
    if (rv) rv.onclick = () => { const s = choisir(aRevoir()); if (s) situation(s.id); haut(); };
    document.getElementById('modeSit').onclick = () => { const s = choisir(SITUATIONS); if (s) situation(s.id); haut(); };
    document.getElementById('flash').onclick = () => { flash(); haut(); };
    document.getElementById('oral').onclick = () => { oral(); haut(); };
    document.getElementById('retenir').onclick = () => { nouveautes(); haut(); };
    app.querySelectorAll('[data-terrain]').forEach(b => b.onclick = () => { setPref('terrain', b.dataset.terrain); accueil(); });
    app.querySelectorAll('.carte[data-cat]').forEach(b => b.onclick = () => { const s = choisir(parCat(b.dataset.cat)); if (s) situation(s.id); haut(); });
  }

  // ---------------- Dialogue écrit (animations coupées ou lecteur d'écran) ----------------
  const nomDe = qui => qui === 'prof' ? 'Toi' : (qui === 'visiteur' ? 'Adulte' : 'Élève');
  function dialogueIntro(sit, cache) {
    const l = (sit.scene && sit.scene.intro) || [];
    if (!l.length) return '';
    return '<div class="' + (cache ? 'sr-only' : 'dialogue') + '">' + (cache ? '<p>Dans la scène :</p>' : '') + l.map(x => '<p><b>' + nomDe(x.qui) + ' :</b> « ' + esc(x.txt) + ' »</p>').join('') + '</div>';
  }

  // ---------------- Situation ----------------
  function situation(id) {
    nettoyer();
    const sit = SITUATIONS.find(s => s.id === id);
    if (!sit) { accueil(); return; }
    Audio8.ensure();
    store.set('ens-derniere', sit.id);
    const liste = parCat(sit.cat);
    const n = liste.indexOf(sit) + 1;
    const ordre = melanger(sit.choix);
    const aff = {};
    ordre.forEach((c, i) => { aff[c.k] = LETTRES[i]; });
    const scenePossible = anim() && sit.intro && sit.scene;
    const suiv = liste[n] || null;
    const fil = [['Accueil', accueil], [catNom(sit.cat), () => { const s = choisir(liste); if (s) situation(s.id); }], ['Situation ' + n + '/' + liste.length, null]];
    let repondu = false;
    app.innerHTML = enTete('train', fil) +
      '<div class="tags">' + sit.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' +
      (scenePossible ? '<div class="scene"><canvas id="cv" aria-hidden="true" tabindex="-1"></canvas><div id="bulles" aria-hidden="true"></div></div>' + dialogueIntro(sit, true) +
        '<p id="sst" class="sst" aria-live="polite"></p><button class="btn petit" id="lancer">Rejouer la scène avec le son</button>' : dialogueIntro(sit, false)) +
      '<p class="texte">' + T(sit.texte) + '</p>' +
      '<p class="question" id="q-' + sit.id + '">Que fais-tu ?</p>' +
      '<div id="choix" role="group" aria-labelledby="q-' + sit.id + '">' + ordre.map(c => '<button class="choix" data-k="' + c.k + '"><b>' + aff[c.k] + '.</b> ' + esc(c.t) + '</button>').join('') + '</div>' +
      '<div id="retourCorr" aria-live="polite"></div>' +
      '<div class="barre-sit no-print"><button class="btn petit" id="retour">Retour</button><span class="chrono" id="chronoAff" hidden></span>' +
      (suiv ? '<button class="btn petit" id="suivanteBas">Situation suivante</button>' : '<span></span>') + '</div>';
    brancherEnTete(fil, () => situation(sit.id));
    document.getElementById('retour').onclick = () => { accueil(); haut(); };
    if (suiv) document.getElementById('suivanteBas').onclick = () => { situation(suiv.id); haut(); };
    if (scenePossible) {
      scene = new Scene(document.getElementById('cv'), document.getElementById('bulles'));
      scene.load(sit);
      jouerIntro(sit);
      document.getElementById('lancer').onclick = () => { Audio8.ensure(); jouerIntro(sit); };
    }
    const repondreUneFois = k => { if (repondu) return; repondu = true; repondre(sit, k, aff, suiv); };
    app.querySelectorAll('.choix').forEach(b => b.onclick = () => repondreUneFois(b.dataset.k));

    if (chronoOn()) {
      let reste = 30;
      const a = document.getElementById('chronoAff');
      a.hidden = false; a.textContent = reste + ' s';
      timer = setInterval(() => {
        reste--; a.textContent = reste + ' s';
        if (reste <= 15) Ambiance.setTension((15 - reste) / 15);
        if (reste <= 5) a.classList.add('urgent');
        if (reste <= 0) { clearInterval(timer); timer = null; repondreUneFois(null); }
      }, 1000);
    }
  }

  function repondre(sit, k, aff, suiv) {
    Audio8.ensure();
    if (timer) { clearInterval(timer); timer = null; }
    const ch = document.getElementById('chronoAff'); if (ch) ch.hidden = true;
    const meilleur = sit.choix.find(c => c.v === 'pertinent');
    const c = k ? sit.choix.find(x => x.k === k) : null;
    app.querySelectorAll('#choix .choix').forEach(b => {
      const x = sit.choix.find(y => y.k === b.dataset.k);
      b.setAttribute('aria-disabled', 'true');
      b.classList.remove('sel', 'sel-ok', 'sel-mid', 'sel-ko', 'attendue');
      if (b.dataset.k === k) { b.classList.add('sel', 'sel-' + VERD(x.v).cls); b.insertAdjacentHTML('beforeend', '<span class="sr-only"> (ton choix : ' + VERD(x.v).label + ')</span>'); }
      else if (x.v === 'pertinent') { b.classList.add('attendue'); b.insertAdjacentHTML('beforeend', '<span class="sr-only"> (réponse pertinente)</span>'); }
    });
    Ambiance.lecture(false);
    Ambiance.setTension(0);
    if (c && scene) {
      scene.play(sc => sit.issues[k].call(sit, sc));
      scene.ambiance(ambianceApresChoix(sit, k), 600);
    } else if (!c) {
      Ambiance.jouer('silence_tendu');
    }
    const v = VERD(c ? c.v : 'eviter');
    if (scene) scene.at(2600, () => Audio8.play(v.son)); else Audio8.play(v.son);

    const p = progres();
    p[sit.id] = { k: k, v: c ? c.v : 'temps' };
    const sauve = store.set('ens-progres', p);

    const G = sit.grille;
    const lignes = [['Valeurs en jeu', G.valeurs], ['Cadre', G.cadre], ['Action immédiate', G.immediat], ['À moyen terme', G.moyen], ['Acteurs', G.acteurs], ['Prévention', G.prevention]];
    const autres = sit.choix.filter(x => x.k !== k).sort((a, b) => aff[a.k] < aff[b.k] ? -1 : 1).map(x =>
      '<li><b>' + aff[x.k] + '</b> <span class="verdict ' + VERD(x.v).cls + '">' + VERD(x.v).label + '</span> ' + T(x.fb) + '</li>').join('');
    const rep = !scene && c && sit.scene && sit.scene.repliques && sit.scene.repliques[k];
    const fiche = ficheDe(sit);

    document.getElementById('retourCorr').innerHTML =
      (rep ? '<div class="dialogue"><p><b>Toi :</b> « ' + esc(rep.p) + ' »</p>' + (rep.r ? '<p><b>' + nomDe(rep.qui || (sit.scene.cible != null ? 'cible' : 'visiteur')) + ' :</b> « ' + esc(rep.r) + ' »</p>' : '') + '</div>' : '') +
      '<div class="corr v-' + v.cls + '" tabindex="-1">' +
      (c ? '<div class="corr-tete"><span>Ton choix : ' + aff[k] + '</span><span class="verdict ' + v.cls + '">' + v.label + '</span></div><p>' + T(c.fb) + '</p>'
         : '<div class="corr-tete"><span>Temps écoulé</span><span class="verdict ko">Pas de réponse</span></div><p>En situation réelle aussi, il faut décider vite. Voici la réponse attendue.</p>') +
      (c && c.v === 'pertinent' ? '' : '<p class="discret">La réponse pertinente était ' + aff[meilleur.k] + ' : ' + T(meilleur.fb) + '</p>') +
      (sauve ? '' : '<p class="discret">Ta progression ne peut pas être enregistrée sur ce navigateur (navigation privée ?).</p>') +
      '<details><summary>Voir l\'analyse complète</summary>' +
      lignes.map(l => '<p><b>' + l[0] + ' :</b> ' + T(l[1]) + '</p>').join('') +
      '<p class="sous">Les autres réponses</p><ul>' + autres + '</ul>' +
      '<p class="source">Source : ' + esc(sit.source) + '</p></details>' +
      '<div class="corr-actions">' +
      (sit.suite ? '<button class="btn petit principal" id="ensuite">Et ensuite ?</button>' : '') +
      (suiv ? '<button class="btn petit' + (sit.suite ? '' : ' principal') + '" id="suivante">Situation suivante</button>' : '') +
      '<button class="btn petit" id="rejouer">Rejouer la situation</button>' +
      (fiche ? '<button class="btn petit" id="versCours">Fiche de cours : ' + esc(fiche.titre) + '</button>' : '') +
      '</div></div><div id="suite"></div>';
    document.getElementById('rejouer').onclick = () => situation(sit.id);
    if (fiche) document.getElementById('versCours').onclick = () => { cours(fiche.id); haut(); };
    if (suiv) document.getElementById('suivante').onclick = () => { situation(suiv.id); haut(); };
    if (sit.suite) document.getElementById('ensuite').onclick = () => suite(sit);
    const corr = app.querySelector('.corr');
    corr.focus({ preventScroll: true });
    corr.scrollIntoView({ behavior: mouvementReduit() ? 'auto' : 'smooth', block: 'nearest' });
  }

  // Deuxième étape d'une situation en plusieurs temps
  function suite(sit) {
    const s = sit.suite, zone = document.getElementById('suite');
    const b0 = document.getElementById('ensuite');
    if (b0) b0.remove();
    const ordre = melanger(s.choix), aff = {};
    ordre.forEach((c, i) => { aff[c.k] = LETTRES[i]; });
    let fait = false;
    zone.innerHTML = '<div class="etape"><p class="etape-titre">Et ensuite ?</p><p class="texte">' + T(s.t) + '</p><div role="group" aria-label="Réponses de la deuxième étape">' +
      ordre.map(c => '<button class="choix" data-k2="' + c.k + '"><b>' + aff[c.k] + '.</b> ' + esc(c.t) + '</button>').join('') + '</div><div id="corr2" aria-live="polite"></div></div>';
    zone.querySelectorAll('[data-k2]').forEach(b => b.onclick = () => {
      if (fait) return;
      fait = true;
      const c = s.choix.find(x => x.k === b.dataset.k2), v = VERD(c.v);
      zone.querySelectorAll('[data-k2]').forEach(x => {
        const y = s.choix.find(z => z.k === x.dataset.k2);
        x.setAttribute('aria-disabled', 'true');
        if (x === b) x.classList.add('sel', 'sel-' + VERD(y.v).cls); else if (y.v === 'pertinent') x.classList.add('attendue');
      });
      Audio8.play(v.son);
      const bon = s.choix.find(x => x.v === 'pertinent');
      document.getElementById('corr2').innerHTML = '<div class="corr v-' + v.cls + '" tabindex="-1"><div class="corr-tete"><span>Ton choix : ' + aff[c.k] + '</span><span class="verdict ' + v.cls + '">' + v.label + '</span></div><p>' + T(c.fb) + '</p>' +
        (c.v === 'pertinent' ? '' : '<p class="discret">La réponse pertinente était ' + aff[bon.k] + ' : ' + T(bon.fb) + '</p>') + '</div>';
      const cr = zone.querySelector('#corr2 .corr'); if (cr) cr.focus({ preventScroll: true });
    });
    zone.scrollIntoView({ behavior: mouvementReduit() ? 'auto' : 'smooth', block: 'start' });
  }

  // ---------------- Questions flash ----------------
  function flash() {
    nettoyer();
    const serie = melanger(FLASH).slice(0, 10);
    const N = serie.length;
    let i = 0, score = 0;
    const record = store.get('ens-flash-record', 0);
    const fil = [['Accueil', accueil], ['Questions flash', null]];
    function question() {
      const f = serie[i];
      const ordre = melanger(f.c.map((t, j) => ({ t: t, j: j })));
      let fait = false;
      app.innerHTML = enTete('train', fil) +
        '<div class="flash-carte"><p class="flash-q">Question ' + (i + 1) + '/' + N + ' · ' + score + ' point' + (score > 1 ? 's' : '') + '</p><p class="texte">' + T(f.q) + '</p><p class="question">Qui contacter ?</p>' +
        '<div role="group" aria-label="Propositions">' + ordre.map((o, k) => '<button class="choix" data-j="' + o.j + '"><b>' + LETTRES[k] + '.</b> ' + T(o.t) + '</button>').join('') + '</div>' +
        '<div id="flashCorr" aria-live="polite"></div></div>';
      brancherEnTete(fil);
      app.querySelectorAll('[data-j]').forEach(b => b.onclick = () => {
        if (fait) return;
        fait = true;
        const j = +b.dataset.j, ok = j === f.r;
        if (ok) score++;
        Audio8.ensure(); Audio8.play(ok ? 'win' : 'lose');
        app.querySelectorAll('[data-j]').forEach(x => {
          x.setAttribute('aria-disabled', 'true');
          if (x === b) x.classList.add('sel', ok ? 'sel-ok' : 'sel-ko');
          else if (+x.dataset.j === f.r) x.classList.add('attendue');
        });
        document.getElementById('flashCorr').innerHTML = '<div class="corr v-' + (ok ? 'ok' : 'ko') + '" tabindex="-1"><div class="corr-tete"><span class="verdict ' + (ok ? 'ok' : 'ko') + '">' + (ok ? 'Bonne réponse' : 'Pas tout à fait') + '</span></div><p>' + T(f.fb) + '</p>' +
          '<div class="corr-actions"><button class="btn petit principal" id="flashSuite">' + (i < N - 1 ? 'Question suivante' : 'Voir mon score') + '</button></div></div>';
        app.querySelector('#flashCorr .corr').focus({ preventScroll: true });
        document.getElementById('flashSuite').onclick = () => { i++; if (i < N) question(); else fin(); haut(); };
      });
    }
    function fin() {
      if (score > record) store.set('ens-flash-record', score);
      app.innerHTML = enTete('train', fil) +
        '<div class="stats"><div class="stat"><span>Ton score</span><b>' + score + '/' + N + '</b></div>' +
        '<div class="stat"><span>Ton record</span><b>' + Math.max(score, record) + '/' + N + '</b></div></div>' +
        '<div class="corr-actions" style="margin-top:1rem"><button class="btn principal" id="encore">Nouvelle série</button><button class="btn" id="voirCours">Revoir la fiche Les acteurs</button></div>';
      brancherEnTete(fil);
      document.getElementById('encore').onclick = flash;
      document.getElementById('voirCours').onclick = () => { cours('acteurs'); haut(); };
    }
    question();
  }

  // ---------------- Mode oral de concours ----------------
  function oral() {
    nettoyer();
    Audio8.ensure();
    const sit = choisir(SITUATIONS);
    if (!sit) { accueil(); return; }
    const scenePossible = anim() && sit.intro && sit.scene;
    const fil = [['Accueil', accueil], ['Mode oral', null]];
    let reste = 120;
    app.innerHTML = enTete('train', fil) +
      '<p class="discret">Comme à l\'entretien avec le jury : prends deux minutes pour formuler ta réponse, à voix haute ou par écrit, sans voir de propositions. Pense aux valeurs, au cadre, à l\'action immédiate, aux suites, aux acteurs et à la prévention.</p>' +
      '<p><span class="chrono" id="oralChrono" role="timer" aria-label="Temps restant">2:00</span> <span class="discret">' + esc(catNom(sit.cat)) + '</span></p>' +
      (scenePossible ? '<div class="scene"><canvas id="cv" aria-hidden="true" tabindex="-1"></canvas><div id="bulles" aria-hidden="true"></div></div>' + dialogueIntro(sit, true) + '<p id="sst" class="sst" aria-live="polite"></p>' : dialogueIntro(sit, false)) +
      '<p class="texte">' + T(sit.texte) + '</p>' +
      '<label for="oralTexte" class="sr-only">Ta réponse</label><textarea id="oralTexte" class="oral-zone" rows="6" placeholder="Ta réponse (facultatif)"></textarea>' +
      '<div class="corr-actions"><button class="btn principal" id="oralFin">J\'ai fini, voir la grille</button><button class="btn" id="oralAutre">Autre situation</button></div>' +
      '<div id="oralGrille" aria-live="polite"></div><p id="oralAnnonce" class="sr-only" aria-live="assertive"></p>';
    brancherEnTete(fil, oral);
    document.getElementById('oralAutre').onclick = oral;
    if (scenePossible) {
      scene = new Scene(document.getElementById('cv'), document.getElementById('bulles'));
      scene.load(sit);
      jouerIntro(sit);
    }
    const aff = document.getElementById('oralChrono');
    timer = setInterval(() => {
      reste--;
      aff.textContent = Math.floor(reste / 60) + ':' + ('0' + (reste % 60)).slice(-2);
      if (reste <= 20) aff.classList.add('urgent');
      if (reste <= 0) { clearInterval(timer); timer = null; document.getElementById('oralAnnonce').textContent = 'Temps écoulé.'; grille(); }
    }, 1000);
    function grille() {
      if (timer) { clearInterval(timer); timer = null; }
      const fin = document.getElementById('oralFin');
      if (fin) fin.remove();
      const G = sit.grille;
      const L = [['Valeurs en jeu', G.valeurs], ['Cadre', G.cadre], ['Action immédiate', G.immediat], ['À moyen terme', G.moyen], ['Acteurs', G.acteurs], ['Prévention', G.prevention]];
      const bon = sit.choix.find(c => c.v === 'pertinent');
      document.getElementById('oralGrille').innerHTML = '<div class="corr" tabindex="-1"><p class="sous">Coche ce que tu as pensé à dire</p>' +
        L.map((l, i) => '<label class="coche"><input type="checkbox" data-g="' + i + '"><span><b>' + l[0] + ' :</b> ' + T(l[1]) + '</span></label>').join('') +
        '<p class="oral-score" id="oralScore">0/6</p>' +
        '<p class="sous">Une réponse attendue</p><p>' + T(bon.t) + '</p><p class="discret">' + T(bon.fb) + '</p>' +
        '<div class="corr-actions"><button class="btn petit" id="oralSit">Faire la situation avec les propositions</button><button class="btn petit principal" id="oralAutre2">Autre situation</button></div></div>';
      const maj = () => { document.getElementById('oralScore').textContent = app.querySelectorAll('[data-g]:checked').length + '/6'; };
      app.querySelectorAll('[data-g]').forEach(x => x.onchange = maj);
      document.getElementById('oralSit').onclick = () => { situation(sit.id); haut(); };
      document.getElementById('oralAutre2').onclick = () => { oral(); haut(); };
      const g = app.querySelector('#oralGrille .corr');
      g.focus({ preventScroll: true });
      g.scrollIntoView({ behavior: mouvementReduit() ? 'auto' : 'smooth', block: 'start' });
    }
    document.getElementById('oralFin').onclick = grille;
  }

  // ---------------- Cours ----------------
  const ficheDe = sit => COURS.find(f => (f.cats || []).includes(sit.cat) || (f.liees || []).includes(sit.id));
  const lienSit = s => '<li><button class="lien" data-sit="' + s.id + '">' + esc(s.titre) + '</button> <span class="discret">' + esc(catNom(s.cat)) + '</span></li>';
  function brancherLiensSit() {
    app.querySelectorAll('[data-sit]').forEach(b => b.onclick = () => { situation(b.dataset.sit); haut(); });
  }
  const liens = t => '<ul class="textes">' + t.map(x => '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>').join('') + '</ul>';
  function tableau(t) {
    if (!t) return '';
    return '<h3>' + esc(t.titre) + '</h3><div class="tableau-cadre"><table class="tableau"><thead><tr>' + t.entetes.map(e => '<th scope="col">' + esc(e) + '</th>').join('') + '</tr></thead><tbody>' +
      t.lignes.map(l => '<tr>' + l.map((c, i) => i ? '<td>' + T(c) + '</td>' : '<th scope="row">' + T(c) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>' +
      (t.note ? '<p class="discret">' + T(t.note) + '</p>' : '');
  }
  const encadre = (cls, titre, l) => l && l.length ? '<div class="encadre ' + cls + '"><p class="encadre-titre">' + titre + '</p><ul>' + l.map(x => '<li>' + T(x) + '</li>').join('') + '</ul></div>' : '';
  function corpsFiche(f, i) {
    return '<p class="fiche-num">Fiche ' + (i + 1) + ' sur ' + COURS.length + ' · mise à jour : ' + COURS_MAJ + '</p>' +
      '<h2 class="fiche-titre">' + esc(f.titre) + '</h2>' +
      '<div class="essentiel"><p class="encadre-titre">L\'essentiel</p><p>' + T(f.essentiel) + '</p></div>' +
      (f.visuel ? '<div class="visuel-cadre">' + VISUELS[f.visuel]() + '</div>' : '') +
      f.sections.map(sec => '<h3>' + esc(sec.t) + '</h3><ul class="liste">' + sec.l.map(x => '<li>' + T(x) + '</li>').join('') + '</ul>').join('') +
      tableau(f.tableau) +
      encadre('nouveau', 'Nouveau ces deux dernières années', f.nouveau) +
      encadre('averifier', 'À vérifier : en cours d\'évolution', f.enCours) +
      '<h3>Textes de référence</h3>' + liens(f.textes);
  }

  function cours(id) {
    nettoyer();
    let i = COURS.findIndex(f => f.id === id);
    if (i < 0) i = 0;
    const f = COURS[i];
    const liees = SITUATIONS.filter(s => (f.cats || []).includes(s.cat) || (f.liees || []).includes(s.id));
    const fil = [['Accueil', accueil], ['Cours', () => cours()], [f.titre, null]];
    const sommaire = COURS.map((c, k) => '<button class="som' + (k === i ? ' actif' : '') + '" data-fiche="' + c.id + '"' + (k === i ? ' aria-current="true"' : '') + '><span class="som-num">' + (k + 1) + '</span>' + esc(c.titre) + '</button>').join('');
    app.innerHTML = enTete('cours', fil) +
      '<div class="cours"><nav class="sommaire" aria-label="Fiches de cours">' + sommaire + '</nav>' +
      '<article class="fiche">' + corpsFiche(f, i) +
      (liees.length ? '<details class="liees"><summary>S\'entraîner : ' + liees.length + ' situation' + (liees.length > 1 ? 's' : '') + ' liée' + (liees.length > 1 ? 's' : '') + '</summary><ul class="arefaire">' + liees.map(lienSit).join('') + '</ul></details>' : '') +
      '<div class="corr-actions fiche-nav">' +
      (i > 0 ? '<button class="btn petit" data-fiche="' + COURS[i - 1].id + '">Fiche précédente</button>' : '') +
      (i < COURS.length - 1 ? '<button class="btn petit" data-fiche="' + COURS[i + 1].id + '">Fiche suivante : ' + esc(COURS[i + 1].titre) + '</button>' : '') +
      '<button class="btn petit" id="imprimerFiche">Imprimer cette fiche</button></div></article></div>';
    brancherEnTete(fil);
    brancherLiensSit();
    document.getElementById('imprimerFiche').onclick = () => window.print();
    app.querySelectorAll('[data-fiche]').forEach(b => b.onclick = () => { cours(b.dataset.fiche); haut(); });
  }

  // Toutes les fiches à la suite, pour l'impression ou le PDF
  function imprimer() {
    nettoyer();
    const fil = [['Accueil', accueil], ['Cours', () => cours()], ['Impression', null]];
    app.innerHTML = enTete('cours', fil) +
      '<div class="corr-actions no-print" style="margin-bottom:1rem"><button class="btn principal" id="lancerImpression">Imprimer ou enregistrer en PDF</button></div>' +
      '<div class="impression">' + COURS.map((f, i) => '<article class="fiche">' + corpsFiche(f, i) + '</article>').join('') + '</div>';
    brancherEnTete(fil);
    document.getElementById('lancerImpression').onclick = () => window.print();
  }

  // Ce qui a changé : regroupe les encadrés « Nouveau » et « À vérifier » des fiches
  function nouveautes() {
    nettoyer();
    const fil = [['Accueil', accueil], ['Ce qui a changé', null]];
    const blocs = COURS.filter(f => (f.nouveau && f.nouveau.length) || (f.enCours && f.enCours.length)).map(f =>
      '<h3>' + esc(f.titre) + '</h3>' + encadre('nouveau', 'Nouveau', f.nouveau) + encadre('averifier', 'À vérifier', f.enCours) +
      '<button class="lien" data-fiche="' + f.id + '">Lire la fiche ' + esc(f.titre) + '</button>').join('');
    const autres = ['Téléphone portable interdit au lycée depuis la rentrée 2026 (circulaire du 2 juillet 2026), avec des exceptions liées au handicap ou à la santé.',
      'Éducation à la vie affective, relationnelle et à la sexualité (EVARS) : programme obligatoire depuis la rentrée 2025.'];
    app.innerHTML = enTete('train', fil) +
      '<article class="fiche"><h2 class="fiche-titre">Ce qui a changé en 2025 et 2026</h2>' +
      '<div class="essentiel"><p>' + autres.map(T).join('<br>') + '</p></div>' + blocs + '</article>';
    brancherEnTete(fil);
    app.querySelectorAll('[data-fiche]').forEach(b => b.onclick = () => { cours(b.dataset.fiche); haut(); });
  }

  // ---------------- Sources ----------------
  function sources(filtre, methode) {
    nettoyer();
    filtre = filtre || 'tout';
    const groupes = {};
    SITUATIONS.forEach(s => { (groupes[s.source] = groupes[s.source] || []).push(s); });
    const estCree = src => /^Cas créé/.test(src);
    const cles = Object.keys(groupes).filter(k => filtre === 'tout' || (filtre === 'cree' ? estCree(k) : !estCree(k)))
      .sort((a, b) => (estCree(a) - estCree(b)) || groupes[b].length - groupes[a].length);
    const nJury = SITUATIONS.filter(s => !estCree(s.source)).length;
    const f = (id, nom) => '<button class="filtre' + (filtre === id ? ' actif' : '') + '" data-filtre="' + id + '" aria-pressed="' + (filtre === id) + '">' + nom + '</button>';
    const fil = [['Accueil', accueil], ['Sources', null]];
    app.innerHTML = enTete('sources', fil) +
      '<p class="accroche">D\'où viennent les ' + SITUATIONS.length + ' situations : ' + nJury + ' sont tirées ou adaptées des rapports de jury et des sujets officiels des concours, ' + (SITUATIONS.length - nJury) + ' ont été créées et vérifiées avec la veille réglementaire.</p>' +
      '<div class="filtres">' + f('tout', 'Toutes') + f('jury', 'Rapports de jury et concours') + f('cree', 'Cas créés') + '</div>' +
      cles.map(k => '<details class="source-bloc"><summary><span>' + esc(k) + '</span><span class="source-n">' + groupes[k].length + '</span></summary><ul class="arefaire">' + groupes[k].map(lienSit).join('') + '</ul></details>').join('') +
      '<h2>Textes officiels cités</h2>' + liens(TEXTES_OFFICIELS) +
      '<h2 id="methode" tabindex="-1">Méthode</h2><ul class="liste">' +
      '<li>Priorité aux sources officielles : Légifrance, Bulletin officiel, education.gouv.fr, Éduscol, IH2EF.</li>' +
      '<li>Au moins deux sources concordantes par règle ; la presse sert seulement à repérer un changement.</li>' +
      '<li>Ce qui est encore en discussion est signalé « À vérifier » dans les fiches de cours.</li>' +
      '<li>Les réponses proposées sont rédigées à partir des attendus et des erreurs fréquentes décrits par les jurys : ce ne sont pas des réponses réelles de candidats.</li>' +
      '<li>Dernière vérification : ' + COURS_MAJ + '. À relire à chaque rentrée.</li></ul>';
    brancherEnTete(fil);
    brancherLiensSit();
    app.querySelectorAll('[data-filtre]').forEach(b => b.onclick = () => sources(b.dataset.filtre));
    if (methode) { const m = document.getElementById('methode'); m.focus(); m.scrollIntoView(); }
  }

  // ---------------- Mes progrès ----------------
  function bilan() {
    nettoyer();
    const p = progres();
    const faites = SITUATIONS.filter(s => p[s.id]);
    const reussies = faites.filter(s => p[s.id].v === 'pertinent');
    const lignes = CATEGORIES.filter(c => parCat(c.id).length).map(c => {
      const l = parCat(c.id);
      const ok = l.filter(s => p[s.id] && p[s.id].v === 'pertinent').length;
      const pct = Math.round(ok / l.length * 100);
      return '<div class="ligne-bilan"><span>' + esc(c.nom) + '</span><div class="jauge" role="progressbar" aria-label="' + esc(c.nom) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div><span>' + ok + '/' + l.length + '</span></div>';
    }).join('');
    const arefaire = aRevoir();
    const fil = [['Accueil', accueil], ['Mes progrès', null]];
    app.innerHTML = enTete('train', fil) +
      '<div class="stats"><div class="stat"><span>Situations faites</span><b>' + faites.length + '/' + SITUATIONS.length + '</b></div>' +
      '<div class="stat"><span>Réponses pertinentes</span><b>' + reussies.length + '</b></div>' +
      '<div class="stat"><span>Record en questions flash</span><b>' + store.get('ens-flash-record', 0) + '/' + Math.min(10, FLASH.length) + '</b></div></div>' +
      '<h2>Réponses pertinentes par thème</h2>' + lignes +
      '<h2>À revoir</h2>' + (arefaire.length ? '<ul class="arefaire">' + arefaire.map(s => '<li><button class="lien" data-id="' + s.id + '">' + esc(s.titre) + '</button></li>').join('') + '</ul>' : '<p class="discret">Rien pour l\'instant.</p>') +
      '<button class="btn petit" id="raz" aria-live="polite">Remettre la progression à zéro</button>';
    brancherEnTete(fil);
    app.querySelectorAll('.lien[data-id]').forEach(b => b.onclick = () => { situation(b.dataset.id); haut(); });
    const raz = document.getElementById('raz');
    raz.onclick = () => {
      if (raz.dataset.ok) { store.set('ens-progres', {}); bilan(); return; }
      raz.dataset.ok = '1'; raz.textContent = 'Clique encore pour confirmer la remise à zéro';
    };
  }

  if (typeof appliquerRevisions === 'function') appliquerRevisions();
  SITUATIONS.forEach(s => MES.preparer(s));
  appliquerConfort();
  renderPied();
  accueil();
})();
