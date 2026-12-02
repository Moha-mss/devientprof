// Schémas des fiches de cours, dessinés en SVG dans le style pixel du site.
const VISUELS = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = (x, y, s, o = {}) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.bold ? ' font-weight="700"' : '') +
    (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + ' fill="' + (o.fill || '#1E293B') + '"' +
    (o.mono ? ' font-family="Courier New, monospace"' : '') + '>' + esc(s) + '</text>';
  const R = (x, y, w, h, fill, o = {}) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' +
    (o.stroke === false ? '' : ' stroke="#2b2b2b" stroke-width="' + (o.sw || 2) + '"') + (o.rx ? ' rx="' + o.rx + '"' : '') + '/>';
  const boite = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="#B8C4D0" stroke-width="1.5" rx="8"/>';
  // Petit personnage pixel (10 x 18)
  const perso = (x, y, col) =>
    R(x + 2, y + 1, 6, 6, '#f2c9a0', { stroke: false }) + R(x + 2, y, 6, 2, '#3b2b20', { stroke: false }) +
    R(x, y + 7, 10, 7, col, { stroke: false }) + R(x + 2, y + 14, 2, 4, '#333', { stroke: false }) + R(x + 6, y + 14, 2, 4, '#333', { stroke: false });
  // Petit bâtiment pixel (22 x 20)
  const batiment = (x, y, col) =>
    R(x, y + 6, 22, 14, col, { sw: 1.5 }) + '<polygon points="' + (x - 2) + ',' + (y + 7) + ' ' + (x + 11) + ',' + y + ' ' + (x + 24) + ',' + (y + 7) + '" fill="#b5523b" stroke="#2b2b2b" stroke-width="1.5"/>' +
    R(x + 4, y + 10, 4, 4, '#fff', { sw: 1 }) + R(x + 14, y + 10, 4, 4, '#fff', { sw: 1 }) + R(x + 9, y + 13, 4, 7, '#6b4a2b', { sw: 1 });
  const fleche = (x1, y1, x2, y2) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#2b2b2b" stroke-width="2" marker-end="url(#pointe)"/>';
  const svg = (w, h, contenu, titre) =>
    '<svg class="visuel" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(titre) + '" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" shape-rendering="crispEdges">' +
    '<defs><marker id="pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2b2b2b"/></marker></defs>' +
    contenu + '</svg>';

  function etablissements() {
    let s = '';
    // Collège
    s += boite(20, 10, 520, 116, '#FFFFFF') + batiment(34, 24, '#e8d9b5');
    s += T(68, 34, 'COLLÈGE', { bold: true, mono: true, size: 15 }) + T(68, 52, '11 à 15 ans · lien avec le département', { size: 12, fill: '#6b6558' });
    ['6e', '5e', '4e', '3e'].forEach((c, i) => { s += R(68 + i * 58, 66, 50, 26, '#E7F4EC', { sw: 1.5 }) + T(93 + i * 58, 84, c, { anchor: 'middle', bold: true }); });
    s += T(68, 112, '→ brevet, puis orientation en fin de 3e', { size: 12 });
    s += T(370, 30, 'Dans certains collèges :', { size: 11, fill: '#6b6558' });
    [['SEGPA', 'enseignement adapté'], ['ULIS', 'handicap (MDPH)'], ['UPE2A', 'élèves allophones']].forEach((d, i) => {
      s += R(370, 38 + i * 27, 160, 22, '#FEF3C7', { sw: 1.5 }) + T(376, 53 + i * 27, d[0], { bold: true, size: 11 }) + T(420, 53 + i * 27, d[1], { size: 9.5 });
    });
    // Flèches
    s += fleche(280, 128, 102, 164) + fleche(280, 128, 280, 164) + fleche(280, 128, 458, 164);
    // Trois lycées
    const col = [
      { x: 20, fill: '#EBF3F9', bat: '#c9d8f2', t: ['LYCÉE GÉNÉRAL', 'ET TECHNO (LGT)'], l: ['2nde générale et techno', '1re', 'Terminale'], fin: ['→ bac général', '   ou technologique'] },
      { x: 198, fill: '#E7F4EC', bat: '#b9e3d2', t: ['LYCÉE', 'PROFESSIONNEL (LP)'], l: ['2nde pro (famille de métiers)', '1re pro', 'Terminale pro'], fin: ['→ bac pro (3 ans), ou CAP', '   (2 ans) ; PFMP en entreprise'] },
      { x: 376, fill: '#f3e8f8', bat: '#dcc6e8', t: ['EREA ou LEA', 'ENS. ADAPTÉ'], l: ['grande difficulté scolaire', 'ou sociale, handicap', 'internat fréquent'], fin: ['→ surtout des CAP'] }
    ];
    col.forEach(c => {
      s += boite(c.x, 166, 164, 196, c.fill) + batiment(c.x + 10, 176, c.bat);
      s += T(c.x + 40, 186, c.t[0], { bold: true, size: 11.5 }) + T(c.x + 40, 200, c.t[1], { bold: true, size: 11.5 });
      c.l.forEach((li, i) => { s += R(c.x + 10, 214 + i * 30, 144, 24, '#FFFFFF', { sw: 1.5 }) + T(c.x + 16, 230 + i * 30, li, { size: 10.5 }); });
      c.fin.forEach((f, i) => { s += T(c.x + 10, 318 + i * 15, f, { size: 10.5, bold: i === 0 }); });
    });
    // Repères
    s += T(20, 392, 'Lycées : lien avec la région. Collèges et lycées publics sont des EPLE (établissements', { size: 11.5 });
    s += T(20, 408, 'publics locaux d\'enseignement) : un chef d\'établissement et un conseil d\'administration.', { size: 11.5 });
    s += T(20, 428, 'Lycée polyvalent : plusieurs voies dans le même lycée.  Lycée des métiers : label pour un', { size: 11.5 });
    s += T(20, 444, 'lycée organisé autour d\'un ensemble de métiers (du CAP au BTS, apprentissage compris).', { size: 11.5 });
    return svg(560, 456, s, 'Schéma du parcours : collège, puis lycée général et technologique, lycée professionnel ou EREA');
  }

  function acteurs() {
    let s = '';
    // Direction
    s += boite(20, 10, 520, 92, '#FFFFFF');
    s += T(34, 32, 'DIRECTION', { bold: true, mono: true, size: 14 });
    [['Chef d\'établissement', 'dirige, préside le CA,', 'décide des sanctions'], ['Adjoint', 'emploi du temps,', 'suivi pédagogique'], ['Gestionnaire', 'budget, cantine,', 'agents, matériel']].forEach((p, i) => {
      const x = 34 + i * 172;
      s += perso(x, 46, '#2b2b2b') + T(x + 18, 54, p[0], { bold: true, size: 11.5 }) + T(x + 18, 70, p[1], { size: 10.5, fill: '#6b6558' }) + T(x + 18, 84, p[2], { size: 10.5, fill: '#6b6558' });
    });
    const groupes = [
      { x: 20, y: 124, fill: '#E7F4EC', col: '#1d9e75', t: 'PÉDAGOGIE', l: [['Professeurs', 'enseignent, évaluent, éduquent'], ['Professeur principal', 'suivi de la classe, orientation'], ['Professeur documentaliste', 'CDI, éducation aux médias'], ['DDFPT (voie pro, techno)', 'ateliers, PFMP, sécurité']] },
      { x: 290, y: 124, fill: '#EBF3F9', col: '#3a6fc4', t: 'VIE SCOLAIRE', l: [['CPE', 'suivi éducatif, absences, climat'], ['AED', 'surveillance, accompagnement'], ['Délégués élèves', 'porte-parole de la classe']] },
      { x: 20, y: 312, fill: '#FDECEA', col: '#c0392b', t: 'SANTÉ ET SOCIAL', l: [['Infirmier', 'soins, écoute, PAI'], ['Médecin scolaire', 'PAI, PAP, avis médicaux'], ['Assistant social', 'aides, protection de l\'enfance'], ['Psychologue de l\'EN', 'orientation, difficultés']] },
      { x: 290, y: 312, fill: '#f3e8f8', col: '#8e44ad', t: 'INCLUSION', l: [['AESH', 'accompagne un ou des élèves'], ['Enseignant référent', 'suit le PPS, réunit l\'ESS'], ['Coordonnateur ULIS', 'élèves de l\'ULIS'], ['Coordonnateur PIAL ou PAS', 'organise l\'accompagnement']] }
    ];
    groupes.forEach(g => {
      s += boite(g.x, g.y, 250, 160, g.fill) + T(g.x + 12, g.y + 22, g.t, { bold: true, mono: true, size: 13 });
      g.l.forEach((li, i) => {
        const y = g.y + 34 + i * 31;
        s += perso(g.x + 12, y, g.col) + T(g.x + 30, y + 8, li[0], { bold: true, size: 11 }) + T(g.x + 30, y + 21, li[1], { size: 10, fill: '#5a554b' });
      });
    });
    // Élève au centre
    s += R(222, 290, 116, 24, '#1B4965', { rx: 4, stroke: false }) + T(280, 306, 'L\'ÉLÈVE', { anchor: 'middle', bold: true, fill: '#fff', mono: true });
    // Partenaires
    s += boite(20, 494, 520, 50, '#FEF3C7') + T(34, 514, 'AUTOUR', { bold: true, mono: true, size: 13 });
    s += T(110, 514, 'Familles · agents de la collectivité (accueil, entretien, cantine)', { size: 11 });
    s += T(110, 532, 'entreprises et tuteurs · associations · police ou gendarmerie · soins', { size: 11 });
    return svg(560, 556, s, 'Schéma des acteurs d\'un établissement autour de l\'élève');
  }

  function sanctions() {
    let s = '';
    s += boite(20, 10, 210, 300, '#EBF3F9') + T(32, 32, 'PUNITIONS', { bold: true, mono: true, size: 14 });
    s += T(32, 50, 'tout personnel', { size: 11, fill: '#6b6558' }) + T(32, 64, '(pour les manquements mineurs)', { size: 11, fill: '#6b6558' });
    ['Excuse orale ou écrite', 'Mot dans le carnet', 'Devoir supplémentaire', 'Retenue', 'Exclusion ponctuelle'].forEach((p, i) => {
      s += perso(32, 80 + i * 36, '#3a6fc4') + T(50, 93 + i * 36, p, { size: 11.5 });
    });
    s += T(50, 250, 'de cours : rare, élève', { size: 10.5, fill: '#5a554b' }) + T(50, 264, 'pris en charge, rapport', { size: 10.5, fill: '#5a554b' }) + T(50, 278, 'écrit au CPE et au chef', { size: 10.5, fill: '#5a554b' });
    s += boite(250, 10, 290, 300, '#FDECEA') + T(262, 32, 'SANCTIONS', { bold: true, mono: true, size: 14 });
    s += T(262, 50, 'chef d\'établissement ou conseil de discipline', { size: 11, fill: '#6b6558' }) + T(262, 64, '(liste limitative, article R511-13)', { size: 11, fill: '#6b6558' });
    const marches = ['Avertissement', 'Blâme', 'Mesure de responsabilisation', 'Exclusion temp. de la classe', 'Exclusion temp. établissement', 'Exclusion définitive'];
    marches.forEach((m, i) => {
      const w = 120 + i * 30, y = 76 + i * 36;
      s += R(262, y, Math.min(w, 266), 28, i === 5 ? '#e7a9a9' : '#FFFFFF', { sw: 1.5 }) + T(268, y + 18, m, { size: 11, bold: i === 5 });
    });
    s += T(262, 300, 'Exclusions temporaires : 8 jours au plus.', { size: 10.5, fill: '#5a554b' });
    s += T(20, 334, 'Jamais de zéro pour punir un comportement : la note mesure les acquis.', { size: 12, bold: true });
    s += T(20, 352, 'Exclusion définitive : seulement par le conseil de discipline.', { size: 12 });
    return svg(560, 362, s, 'Schéma : punitions d\'un côté, échelle des sanctions de l\'autre');
  }

  return { etablissements, acteurs, sanctions };
})();
