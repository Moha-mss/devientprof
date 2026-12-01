// Catégories et banque de situations.
// Verdicts possibles : 'pertinent', 'acceptable', 'eviter'.

const CATEGORIES = [
  { id: 'seance', nom: 'Lancer et conduire une séance' },
  { id: 'gestion', nom: 'Gestion de classe et posture' },
  { id: 'apprentissage', nom: "Difficultés d'apprentissage et motivation" },
  { id: 'valeurs', nom: 'Valeurs de la République et laïcité' },
  { id: 'discriminations', nom: 'Discriminations et harcèlement' },
  { id: 'protection', nom: "Bien-être et protection de l'élève" },
  { id: 'securite', nom: 'Sécurité' },
  { id: 'sante', nom: 'Santé' },
  { id: 'inclusion', nom: 'Inclusion' },
  { id: 'parents', nom: 'Parents et partenaires' }
];

const SITUATIONS = [

  // ---------------------------------------------------------------
  {
    id: 'menace-salle-info',
    cat: 'gestion',
    titre: 'Menace en salle informatique',
    tags: ['lycée pro', '1re AGOrA'],
    source: 'Rapport du jury CAPLP économie et gestion, session 2025',
    texte: "Tu as une classe de 1re AGOrA en salle informatique. Un élève bavarde depuis le début et ne fait pas le travail demandé. Tu l'as repris trois fois. À la quatrième remarque, il se retourne, furieux : « Tu vas voir à la sortie. »",
    choix: [
      { k: 'A', t: 'Tu lui réponds fermement sur le même ton pour montrer à la classe que tu ne te laisses pas faire.', v: 'eviter',
        fb: "Répondre sur le même ton fait monter la tension devant toute la classe et peut te mettre en faute. L'autorité passe par le calme." },
      { k: 'B', t: "Tu restes calme, tu refuses l'escalade, tu l'exclus ponctuellement en le faisant accompagner à la vie scolaire par un délégué, puis tu rédiges un rapport d'incident.", v: 'pertinent',
        fb: "Tu protèges la classe et toi-même sans nourrir le conflit. L'exclusion ponctuelle reste exceptionnelle : l'élève est accompagné et tu informes par écrit le CPE et le chef d'établissement." },
      { k: 'C', t: "Tu ignores la phrase pour ne pas perturber le cours, et tu n'en parles à personne.", v: 'eviter',
        fb: "Une menace envers un membre du personnel ne peut pas rester sans suite : le chef d'établissement doit engager une procédure disciplinaire. Et la classe retient que tout est permis." },
      { k: 'D', t: "Tu lui mets 0 au travail du jour et tu annonces qu'il sera exclu définitivement.", v: 'eviter',
        fb: "On ne baisse pas une note pour punir un comportement, et l'exclusion définitive relève du conseil de discipline, pas du professeur." }
    ],
    grille: {
      valeurs: "Respect d'autrui, autorité légitime du professeur, droit de tous les élèves à apprendre dans le calme.",
      cadre: "Règlement intérieur ; circulaire du 27 mai 2014 sur les punitions et sanctions (distinction entre note et comportement) ; article R421-10 du Code de l'éducation (procédure disciplinaire obligatoire en cas de violence verbale envers un personnel) ; protection fonctionnelle de l'agent.",
      immediat: "Calme, mise à distance de l'élève, reprise du cours.",
      moyen: "Rapport d'incident le jour même, entretien à froid avec l'élève en présence du CPE ou du professeur principal, information de la famille.",
      acteurs: "CPE, chef d'établissement, professeur principal, famille.",
      prevention: "Règles de la salle informatique posées dès la première séance, consignes claires, travail engageant, repérage des signes d'agacement avant l'explosion."
    },
    scene: { decor: 'salle_info', prof: { x: 100, y: 82, f: 'back' } },
    base(sc) { const t = sc.S[9]; t.f = 'front'; t.ang = 1; },
    intro(sc) {
      this.base(sc);
      [3, 8, 10].forEach(i => sc.S[i].m = 1);
      Audio8.mur(0.05);
      sc.at(150, () => Audio8.play('scrape'));
      sc.at(380, () => Audio8.play('sting'));
      sc.say(90, 70, 'Tu vas voir à la sortie.', 320, 500);
    },
    issues: {
      A(sc) {
        this.base(sc);
        Audio8.mur(0.08);
        sc.say(104, 80, 'Tu me parles autrement !', 200, 200);
        sc.say(90, 70, 'Et alors ?!', 320, 1500);
        sc.at(900, () => { Audio8.play('scrape'); Audio8.mur(0.22); });
        sc.during(900, 1e9, (e, fr) => sc.S.forEach((s, i) => { if (i !== 9) { s.st = 1; s.m = (i % 2 === fr) ? 1 : 0; } }));
        sc.during(900, 6000, e => sc.once('b' + Math.floor(e / 520), () => Audio8.play('thump')));
        sc.overlay((e, fr, s) => { if (e > 900 && fr) { s.x.fillStyle = 'rgba(226,75,74,0.16)'; s.x.fillRect(0, 0, 160, 100); } });
      },
      B(sc) {
        this.base(sc);
        const t = sc.S[9], d = sc.S[10];
        t.ang = 0; t.f = 'back';
        Audio8.mur(0.02, 1);
        sc.fx.glow = 1;
        sc.say(104, 80, 'Tu sors avec Inès, on en reparle à froid.', 200, 200);
        const path = s => [[s.x, 84], [140, 84], [140, 32]];
        sc.walk(t, path(t), 400, 22, { vanish: true, onEnd: () => Audio8.play('door') });
        sc.walk(d, path(d), 900, 22, { vanish: true });
        sc.during(400, 8000, e => { if (t.w) sc.once('s' + Math.floor(e / 300), () => Audio8.play('step')); });
        sc.at(5200, () => { sc.clearSay(); sc.say(50, 40, "Bien, on reprend l'exercice.", 200, 5200); });
      },
      C(sc) {
        this.base(sc);
        sc.S[9].ang = 0;
        Audio8.mur(0.05);
        sc.say(104, 80, '...', 180, 200);
        sc.say(90, 70, 'Tranquille.', 320, 900);
        sc.at(1300, () => {
          Audio8.mur(0.18);
          sc.say(38, 40, 'bla bla', 420, 1300);
          sc.say(122, 40, "hé, t'as vu ?", 380, 1700);
        });
      },
      D(sc) {
        this.base(sc);
        sc.S[9].st = 1;
        Audio8.mur(0.06);
        sc.at(100, () => Audio8.play('chalk'));
        sc.underlay((e, fr, s) => { if (e > 100) { s.r(46, 5, 10, 2, '#ffffff'); s.r(46, 15, 10, 2, '#ffffff'); s.r(44, 7, 2, 8, '#ffffff'); s.r(56, 7, 2, 8, '#ffffff'); } });
        sc.say(104, 80, 'Zéro, et tu seras exclu !', 200, 700);
        sc.say(90, 70, "C'est injuste !", 340, 2000);
        sc.at(900, () => { Audio8.mur(0.24); sc.S.forEach((s, i) => { if (i !== 9) s.m = 1; }); });
        sc.at(1800, () => Audio8.play('scrape'));
      }
    }
  },

  // ---------------------------------------------------------------
  {
    id: 'videoprojecteur-panne',
    cat: 'seance',
    titre: 'Le vidéoprojecteur ne marche pas',
    tags: ['tous niveaux', '2de bac pro'],
    source: 'Cas créé',
    texte: "Tu commences ta séance avec une classe de 2de bac pro. Tout ton cours repose sur un diaporama avec des vidéos. Tu allumes le vidéoprojecteur : rien ne s'affiche. Après deux minutes d'essais, les élèves commencent à s'agiter : « Monsieur, on fait rien alors ? »",
    choix: [
      { k: 'A', t: 'Tu continues à chercher la panne jusqu\'à ce que ça marche : les élèves patienteront.', v: 'eviter',
        fb: "Pendant que tu bricoles, la classe n'a plus de cadre et l'agitation monte. Le temps d'apprentissage est perdu, et il sera difficile de reprendre la main." },
      { k: 'B', t: "Tu annonces calmement un changement de plan : tu écris au tableau les questions clés, tu fais travailler les élèves sur le manuel ou une activité papier, et tu signales la panne à la fin de l'heure.", v: 'pertinent',
        fb: "Tu gardes la main sur la classe et sur le temps d'apprentissage. Une séance bien préparée a toujours une version de secours qui ne dépend pas du numérique." },
      { k: 'C', t: "Tu appelles le service informatique et, en attendant, tu lances un rappel oral de la séance précédente.", v: 'acceptable',
        fb: "Prévenir est utile et le rappel oral occupe la classe. Mais si la panne dure, il faut basculer vers un vrai plan B au lieu d'attendre la réparation." },
      { k: 'D', t: 'Tu demandes aux élèves de sortir leur téléphone pour regarder les vidéos du cours sur leur écran.', v: 'eviter',
        fb: "Tous les élèves n'ont pas de téléphone, de batterie ou de forfait, l'usage du téléphone en classe dépend du règlement intérieur, et c'est la porte ouverte à la distraction." }
    ],
    grille: {
      valeurs: "Égalité d'accès aux apprentissages, continuité du service public d'éducation.",
      cadre: "Référentiel des compétences des métiers du professorat (arrêté du 1er juillet 2013), notamment construire et animer des situations d'enseignement et organiser un mode de fonctionnement du groupe favorisant l'apprentissage ; règlement intérieur pour l'usage des téléphones.",
      immediat: "Annoncer calmement le changement et donner une tâche à toute la classe en moins d'une minute.",
      moyen: "Signaler la panne (service informatique, ENT, vie scolaire), passer les vidéos à la séance suivante ou les déposer sur l'ENT.",
      acteurs: 'Référent ou service numérique, vie scolaire, collègues (salle disponible).',
      prevention: 'Tester le matériel avant le cours, prévoir une version papier ou au tableau, garder ses fichiers en local sur une clé.'
    },
    scene: { decor: 'salle_classe', prof: { x: 38, y: 24, f: 'front' } },
    base(sc) { sc.fx.screen = 'nosignal'; sc.fx.led = 1; },
    intro(sc) {
      this.base(sc);
      Audio8.mur(0.06);
      [200, 450, 700].forEach(t => sc.at(t, () => Audio8.play('tap')));
      sc.say(42, 22, 'Bon... ça ne marche pas.', 200, 900);
      sc.at(2000, () => { Audio8.mur(0.14); [1, 4, 6, 11].forEach(i => sc.S[i].m = 1); });
      sc.say(74, 72, 'Monsieur, on fait rien alors ?', 340, 2300);
    },
    issues: {
      A(sc) {
        this.base(sc);
        Audio8.mur(0.08);
        sc.say(42, 22, 'Attendez, je vais y arriver...', 200, 300);
        sc.walk(sc.P, [[80, 26], [40, 24], [80, 26], [40, 24], [80, 26]], 600, 20);
        sc.during(600, 6000, e => sc.once('t' + Math.floor(e / 500), () => Audio8.play('tap')));
        sc.at(1500, () => Audio8.mur(0.25));
        sc.during(1500, 1e9, (e, fr) => sc.S.forEach((s, i) => { s.st = (i % 3 === 0) ? 1 : 0; s.m = (i % 2 === fr) ? 1 : 0; }));
        sc.say(90, 48, "C'est long là !", 380, 2200);
        sc.overlay((e, fr, s) => {
          if (e < 1500) return;
          s.r(142, 3, 13, 13, '#2b2b2b'); s.r(143, 4, 11, 11, '#ffffff');
          const a = (e / 300) % (Math.PI * 2);
          for (let k = 0; k < 4; k++) s.r(148 + Math.round(Math.cos(a) * k), 9 + Math.round(Math.sin(a) * k), 1, 1, '#e24b4a');
        });
      },
      B(sc) {
        this.base(sc);
        Audio8.mur(0.1);
        sc.say(42, 22, 'Changement de plan : on travaille sur le manuel.', 200, 200);
        [2000, 2600, 3200].forEach((t, i) => sc.at(t, () => { Audio8.play('marker'); sc.fx.wb = i + 1; }));
        sc.at(2200, () => Audio8.mur(0.03, 0.6));
        sc.at(2400, () => { sc.fx.screen = 'off'; sc.fx.led = 0; sc.S.forEach(s => { s.paper = 1; s.m = 0; }); });
      },
      C(sc) {
        this.base(sc);
        Audio8.mur(0.08);
        sc.at(300, () => Audio8.play('ring'));
        sc.say(42, 22, "J'appelle le service info. Rappelez-moi la séance d'hier.", 200, 400);
        sc.at(2600, () => { Audio8.mur(0.05); [0, 5, 7].forEach(i => sc.S[i].hand = 1); });
        sc.at(4200, () => { [0, 5, 7].forEach(i => sc.S[i].hand = 0); Audio8.mur(0.13); [2, 8].forEach(i => sc.S[i].m = 1); });
        sc.say(74, 72, 'Ça va durer longtemps ?', 340, 4400);
      },
      D(sc) {
        this.base(sc);
        Audio8.mur(0.08);
        sc.say(42, 22, 'Sortez vos téléphones, regardez la vidéo.', 200, 200);
        const avec = [0, 2, 3, 5, 6, 9, 11];
        avec.forEach((i, n) => sc.at(1800 + n * 150, () => { sc.S[i].phone = 1; Audio8.play('notif'); }));
        sc.at(2400, () => Audio8.mur(0.16));
        sc.say(114, 48, "J'ai plus de batterie !", 400, 2600);
        sc.say(74, 72, "J'ai pas de forfait...", 340, 3500);
      }
    }
  }
];

// Son de verdict joué après la scène de conséquence
const VERDICTS = {
  pertinent: { label: 'Pertinent', cls: 'ok', son: 'win' },
  acceptable: { label: 'Acceptable mais incomplet', cls: 'mid', son: 'mid' },
  eviter: { label: 'À éviter', cls: 'ko', son: 'lose' }
};
