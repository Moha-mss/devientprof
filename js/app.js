// Navigation entre les écrans, progression et chrono.
(function () {
  const app = document.getElementById('app');
  let scene = null, timer = null;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const progres = () => store.get('ens-progres', {});
  const chronoOn = () => store.get('ens-chrono', false);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const catNom = id => (CATEGORIES.find(c => c.id === id) || {}).nom || '';
  const parCat = id => SITUATIONS.filter(s => s.cat === id);

  function nettoyer() {
    if (scene) { scene.stop(); scene = null; }
    if (timer) { clearInterval(timer); timer = null; }
    Ambiance.finir();
  }

  // Lance l'intro ; une fois la scène posée, l'ambiance baisse un peu pendant la lecture
  function jouerIntro(sit) {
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

  // ---------------- Accueil ----------------
  function accueil() {
    nettoyer();
    const p = progres();
    const cartes = CATEGORIES.map(c => {
      const liste = parCat(c.id);
      const faites = liste.filter(s => p[s.id]).length;
      const vide = liste.length === 0;
      return '<button class="carte' + (vide ? ' vide' : '') + '" data-cat="' + c.id + '"' + (vide ? ' disabled' : '') + '>' +
        '<span class="carte-nom">' + esc(c.nom) + '</span>' +
        '<span class="carte-compte">' + (vide ? 'Bientôt' : faites + '/' + liste.length) + '</span></button>';
    }).join('');
    app.innerHTML =
      '<header class="haut"><h1 class="logo">En situation</h1><div class="haut-actions">' + boutonSon() +
      '<button class="btn petit" id="prog">Ma progression</button></div></header>' +
      '<p class="accroche">Entraîne-toi à réagir aux situations de classe, de la mise en route d\'un cours à l\'alarme incendie.</p>' +
      '<div class="barre-actions"><button class="btn principal" id="hasard">Situation au hasard</button>' +
      '<label class="chrono-opt"><input type="checkbox" id="chrono"' + (chronoOn() ? ' checked' : '') + '> Mode chrono (30 s par situation)</label></div>' +
      '<div class="grille">' + cartes + '</div>' +
      '<p class="note">Pas de son ? Vérifie le volume et, sur iPhone, le mode silencieux.</p>';
    brancherSon();
    document.getElementById('prog').onclick = bilan;
    document.getElementById('chrono').onchange = e => store.set('ens-chrono', e.target.checked);
    document.getElementById('hasard').onclick = () => {
      const p2 = progres();
      const restantes = SITUATIONS.filter(s => !p2[s.id]);
      const pool = restantes.length ? restantes : SITUATIONS;
      situation(pool[Math.floor(Math.random() * pool.length)].id);
    };
    app.querySelectorAll('.carte[data-cat]').forEach(b => b.onclick = () => {
      const l = parCat(b.dataset.cat);
      const p2 = progres();
      const s = l.find(x => !p2[x.id]) || l[0];
      situation(s.id);
    });
  }

  // ---------------- Situation ----------------
  function situation(id) {
    nettoyer();
    const sit = SITUATIONS.find(s => s.id === id);
    const liste = parCat(sit.cat);
    const n = liste.indexOf(sit) + 1;
    app.innerHTML =
      '<header class="haut"><button class="btn petit" id="retour">Retour</button>' +
      '<span class="fil">' + esc(catNom(sit.cat)) + ' · Situation ' + n + '/' + liste.length + '</span>' +
      '<div class="haut-actions"><span class="chrono" id="chronoAff" hidden></span>' + boutonSon() + '</div></header>' +
      '<div class="tags">' + sit.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' +
      '<div class="scene"><canvas id="cv"></canvas><div id="bulles"></div></div>' +
      '<button class="btn petit" id="lancer">Lancer la scène avec le son</button>' +
      '<p class="texte">' + esc(sit.texte) + '</p>' +
      '<p class="question">Que fais-tu ?</p>' +
      '<div id="choix">' + sit.choix.map(c => '<button class="choix" data-k="' + c.k + '"><b>' + c.k + '.</b> ' + esc(c.t) + '</button>').join('') + '</div>' +
      '<div id="retourCorr"></div>';
    brancherSon();
    document.getElementById('retour').onclick = accueil;
    scene = new Scene(document.getElementById('cv'), document.getElementById('bulles'));
    scene.load(sit);
    jouerIntro(sit);
    document.getElementById('lancer').onclick = () => { Audio8.ensure(); jouerIntro(sit); };
    app.querySelectorAll('.choix').forEach(b => b.onclick = () => repondre(sit, b.dataset.k));

    if (chronoOn()) {
      let reste = 30;
      const aff = document.getElementById('chronoAff');
      aff.hidden = false; aff.textContent = reste + ' s';
      timer = setInterval(() => {
        reste--; aff.textContent = reste + ' s';
        if (reste <= 15) Ambiance.setTension((15 - reste) / 15);
        if (reste <= 5) aff.classList.add('urgent');
        if (reste <= 0) { clearInterval(timer); timer = null; repondre(sit, null); }
      }, 1000);
    }
  }

  function repondre(sit, k) {
    Audio8.ensure();
    if (timer) { clearInterval(timer); timer = null; const a = document.getElementById('chronoAff'); if (a) a.hidden = true; }
    const meilleur = sit.choix.find(c => c.v === 'pertinent');
    const c = k ? sit.choix.find(x => x.k === k) : null;
    app.querySelectorAll('.choix').forEach(b => b.classList.toggle('sel', b.dataset.k === k));
    Ambiance.lecture(false);
    Ambiance.setTension(0);
    if (c) {
      scene.play(sc => sit.issues[k].call(sit, sc));
      scene.ambiance(ambianceApresChoix(sit, k), 600);
    } else {
      Ambiance.jouer('silence_tendu');
    }
    const v = VERDICTS[c ? c.v : 'eviter'];
    if (scene) scene.at(2600, () => Audio8.play(v.son));

    const p = progres();
    p[sit.id] = { k: k, v: c ? c.v : 'temps' };
    store.set('ens-progres', p);

    const G = sit.grille;
    const lignes = [['Valeurs en jeu', G.valeurs], ['Cadre', G.cadre], ['Action immédiate', G.immediat], ['À moyen terme', G.moyen], ['Acteurs', G.acteurs], ['Prévention', G.prevention]];
    const autres = sit.choix.filter(x => x.k !== k).map(x =>
      '<li><b>' + x.k + '</b> <span class="verdict ' + VERDICTS[x.v].cls + '">' + VERDICTS[x.v].label + '</span> ' + esc(x.fb) + '</li>').join('');
    const liste = parCat(sit.cat);
    const suiv = liste[liste.indexOf(sit) + 1];

    document.getElementById('retourCorr').innerHTML =
      '<div class="corr">' +
      (c ? '<div class="corr-tete"><span>Ton choix : ' + k + '</span><span class="verdict ' + v.cls + '">' + v.label + '</span></div><p>' + esc(c.fb) + '</p>'
         : '<div class="corr-tete"><span>Temps écoulé</span><span class="verdict ko">Pas de réponse</span></div><p>En situation réelle aussi, il faut décider vite. Voici la réponse attendue.</p>') +
      (c && c.v === 'pertinent' ? '' : '<p class="discret">La réponse pertinente était ' + meilleur.k + ' : ' + esc(meilleur.fb) + '</p>') +
      '<details><summary>Voir l\'analyse complète</summary>' +
      lignes.map(l => '<p><b>' + l[0] + ' :</b> ' + esc(l[1]) + '</p>').join('') +
      '<p class="sous">Les autres réponses</p><ul>' + autres + '</ul>' +
      '<p class="source">Source : ' + esc(sit.source) + '</p></details>' +
      '<div class="corr-actions"><button class="btn petit" id="rejouer">Rejouer la scène</button>' +
      (suiv ? '<button class="btn petit" id="suivante">Situation suivante</button>' : '') +
      '<button class="btn petit" id="cats">Retour aux catégories</button></div></div>';
    document.getElementById('rejouer').onclick = () => situation(sit.id);
    document.getElementById('cats').onclick = accueil;
    if (suiv) document.getElementById('suivante').onclick = () => situation(suiv.id);
    document.getElementById('retourCorr').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      '<div class="stat"><span>Réponses pertinentes</span><b>' + reussies.length + '</b></div></div>' +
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

  SITUATIONS.forEach(s => MES.preparer(s));
  accueil();
})();
