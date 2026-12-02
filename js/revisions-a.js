// Réponses réécrites : quatre réponses de longueur proche, qui ne diffèrent que sur un point
// (le bon acteur, le bon moment, le bon circuit, le bon geste, le bon cadre).
// Format : R(id, { d: décor, c: [[verdict, texte, retour] x4], r: { A: [prof, réaction, qui?] }, amb: {}, suite: { t, c } })
// Verdicts : p = pertinent, a = acceptable, e = à éviter. Les lettres A à D suivent l'ordre de c ; l'affichage est mélangé.

const REVISIONS = {};
function R(id, o) { REVISIONS[id] = o; }

function appliquerRevisions() {
  const V = { p: 'pertinent', a: 'acceptable', e: 'eviter' };
  SITUATIONS.forEach(sit => {
    const o = REVISIONS[sit.id];
    if (!o) return;
    const L = ['A', 'B', 'C', 'D'];
    if (o.c) sit.choix = o.c.map((c, i) => ({ k: L[i], v: V[c[0]], t: c[1], fb: c[2] }));
    const scn = sit.scene;
    if (!scn) return;
    if (o.d) scn.decor = o.d;
    if (o.r && scn.type) {
      const avant = scn.repliques || {};
      const rep = {};
      L.forEach(k => {
        const n = o.r[k];
        if (!n) return;
        const q = n[2] !== undefined ? n[2] : (avant[k] && avant[k].qui !== undefined ? avant[k].qui : undefined);
        rep[k] = { p: n[0], r: n[1] };
        if (q !== undefined) rep[k].qui = q;
      });
      scn.repliques = rep;
      delete scn.ambiances;
      delete sit.ambiances;
    }
    if (o.amb) scn.ambiances = o.amb;
    if (o.suite) sit.suite = { t: o.suite.t, choix: o.suite.c.map((c, i) => ({ k: L[i], v: V[c[0]], t: c[1], fb: c[2] })) };
  });
  // Bonne réponse raccourcie (revisions-d.js) pour qu'elle ne se reconnaisse pas à sa longueur
  if (typeof RACCOURCIS !== 'undefined') SITUATIONS.forEach(s => {
    const t = RACCOURCIS[s.id], p = s.choix.find(c => c.v === 'pertinent');
    if (t && p) p.t = t;
  });
}

// ===================== SÉANCE =====================
R('menace-salle-info', { c: [
  ['e', "Tu lui réponds fermement, devant la classe, que tu ne te laisseras pas menacer, puis tu reprends le cours et tu en parles au CPE en fin de journée.", "Répondre publiquement sur le ton de l'affrontement nourrit l'escalade. Et une menace se signale par écrit, sans attendre la fin de la journée."],
  ['p', "Tu restes calme, tu l'exclus ponctuellement en le faisant accompagner à la vie scolaire par un délégué, et tu rédiges le jour même un rapport au CPE et au chef d'établissement.", "Mise à distance sans escalade, élève accompagné, rapport écrit le jour même : la direction doit engager une procédure disciplinaire pour une menace envers un personnel."],
  ['e', "Tu restes calme, tu poursuis le cours sans relever la phrase pour ne pas lui donner d'importance, et tu en parles au professeur principal la semaine suivante.", "Une menace envers un personnel ne se laisse pas passer : elle se signale tout de suite et par écrit à la direction, pas une semaine plus tard au professeur principal."],
  ['e', "Tu restes calme, tu lui mets zéro au travail du jour et tu lui annonces qu'il passera en conseil de discipline pour exclusion définitive.", "Une note ne sanctionne pas un comportement, et seul le chef d'établissement décide d'engager un conseil de discipline."]
] });

R('videoprojecteur-panne', { c: [
  ['e', "Tu continues à chercher la panne quelques minutes encore, en demandant aux élèves de patienter calmement, puis tu lanceras le diaporama prévu.", "Chaque minute sans tâche fait monter l'agitation. Il faut donner du travail tout de suite et chercher la panne plus tard."],
  ['p', "Tu annonces un changement de plan, tu écris les questions clés au tableau, tu fais travailler sur le manuel et tu signales la panne au référent numérique après l'heure.", "La classe a une tâche en moins d'une minute, et la panne est signalée au bon interlocuteur sans interrompre le cours."],
  ['a', "Tu appelles tout de suite le référent numérique depuis la salle et, en attendant qu'il arrive, tu fais un rappel oral de la séance précédente.", "Le rappel oral occupe un moment, mais tu dépends de l'arrivée du référent. Mieux vaut basculer sur une activité complète et signaler ensuite."],
  ['e', "Tu demandes aux élèves de sortir leur téléphone pour regarder les vidéos du cours sur leur écran, en binôme pour ceux qui n'ont pas de forfait.", "Le téléphone est interdit par principe, y compris au lycée depuis la rentrée 2026, et tous les élèves n'ont pas d'accès à internet."]
] });

R('premier-cours', { d: 'salle_classe2', c: [
  ['e', "Tu les laisses s'installer où ils veulent, tu te présentes en quelques mots et tu commences directement le cours ; les règles viendront au premier problème.", "Les premières minutes posent le cadre. Sans règles annoncées, la première transgression devient la norme."],
  ['a', "Tu accueilles les élèves à la porte, tu les places selon un plan de classe et tu lis l'intégralité du règlement intérieur pendant une demi-heure.", "Le cadre est posé, mais une lecture intégrale de trente minutes lasse la classe dès la première heure."],
  ['p', "Tu accueilles les élèves à la porte, tu poses calmement trois ou quatre règles de fonctionnement, puis tu lances une activité courte qu'ils peuvent réussir.", "Accueil, règles peu nombreuses et claires, première réussite : c'est ce qui installe le cadre et la confiance."],
  ['e', "Tu accueilles les élèves à la porte, tu fais quelques blagues pour détendre l'atmosphère et tu promets peu de devoirs s'ils restent calmes.", "Chercher à se faire apprécier en négociant le travail affaiblit ton autorité dès le premier jour."]
], r: { A: ['Installez-vous où vous voulez.', 'Cool, au fond !'], B: ['Je vais vous lire le règlement.', 'Encore trente minutes ?'], C: ['Trois règles, puis un défi rapide.', 'OK, ça va.'], D: ['Pas trop de devoirs si vous êtes sages !', 'Trop facile.'] } });

R('consigne-mal-comprise', { d: 'salle_classe3', c: [
  ['a', "Tu repasses voir chaque élève qui s'est trompé pour lui réexpliquer la consigne individuellement, en recommençant avec lui.", "Tu aides, mais tu passes tout le temps restant à répéter la même chose. Quand la moitié de la classe se trompe, c'est la consigne qu'il faut reprendre pour tous."],
  ['p', "Tu arrêtes toute la classe, tu fais reformuler la consigne par un élève, tu l'écris au tableau avec un exemple, puis tu relances le travail.", "Quand l'erreur est collective, on arrête tout le monde : reformulation, écrit, exemple. C'est rapide et ça sert à tous."],
  ['e', "Tu arrêtes toute la classe et tu redis la consigne exactement comme la première fois, mais plus lentement et plus fort.", "Répéter la même formulation ne règle pas l'incompréhension. Il faut la reformuler, l'écrire et donner un exemple."],
  ['e', "Tu laisses les élèves terminer comme ils l'ont compris, et tu expliqueras la bonne consigne au moment de la correction collective.", "Laisser travailler sur une mauvaise consigne fait perdre la séance et décourage ceux qui se sont trompés."]
], r: { A: ['Je te réexplique...', 'Et moi aussi ?'], B: ['Stop. Qui reformule la consigne ?', 'Ah, d\'accord !'], C: ['JE RÉPÈTE LA CONSIGNE.', 'Toujours pas compris...'], D: ['On verra à la correction.', 'J\'ai tout faux alors ?'] } });

R('retards-en-cascade', { c: [
  ['p', "Tu accueilles chaque retardataire d'un geste sans interrompre ton explication, tu notes l'heure d'arrivée et tu appliques le règlement intérieur, puis tu leur parles en fin d'heure.", "Le cours n'est pas coupé, le retard est noté et traité selon le règlement, et l'échange a lieu à froid."],
  ['e', "Tu accueilles chaque retardataire d'un geste, tu notes l'heure d'arrivée, puis tu les renvoies chercher un billet à la vie scolaire avant de les accepter.", "Selon le règlement de l'établissement, cela peut se faire, mais envoyer seuls trois élèves dans les couloirs pendant le cours pose un problème de surveillance."],
  ['e', "Tu t'arrêtes à chaque entrée pour demander à voix haute la raison du retard, devant la classe, avant de les laisser s'asseoir.", "Chaque arrêt coupe le cours et donne un public aux retardataires."],
  ['a', "Tu accueilles chaque retardataire d'un geste sans interrompre ton explication, et tu les laisses s'asseoir sans rien noter pour ne pas perdre de temps.", "Le cours continue, mais sans trace ni suite, les retards se banaliseront."]
], r: { A: ['(geste) Assieds-toi, on en parle après.', 'D\'accord.'], B: ['Va d\'abord chercher un billet.', 'Encore ressortir ?'], C: ['Pourquoi tu arrives à cette heure ?', 'Mon bus, monsieur...'], D: ['(geste) Installe-toi.', 'Tranquille.'] } });

R('fin-trop-tot', { d: 'salle_classe2', c: [
  ['e', "Tu les laisses ranger et discuter calmement jusqu'à la sonnerie, puisque le travail prévu est terminé.", "Un quart d'heure laissé libre devient vite bruyant et c'est du temps d'apprentissage perdu."],
  ['e', "Tu les laisses sortir quelques minutes avant la sonnerie, en leur demandant de ne pas faire de bruit dans les couloirs.", "Les élèves restent sous ta responsabilité jusqu'à la fin de l'heure. Les libérer en avance pose un problème de surveillance."],
  ['a', "Tu leur demandes de commencer leurs devoirs pour la prochaine fois, en silence, jusqu'à la sonnerie.", "C'est mieux que rien, mais sans accompagnement l'activité est peu efficace."],
  ['p', "Tu lances une activité courte prévue à l'avance : questions flash sur la séance, petit quiz de révision ou début de l'exercice suivant.", "Prévoir une activité de réserve permet d'utiliser tout le temps et de consolider ce qui vient d'être appris."]
], r: { A: ['Discutez calmement.', 'Trop bien !'], B: ['Vous pouvez y aller, sans bruit.', 'Ouais !'], C: ['Commencez vos devoirs.', 'Pfff...'], D: ['Quiz flash ! Question 1...', 'Je sais !'] } });

R('groupe-chaos', { d: 'salle_classe3', c: [
  ['a', "Tu arrêtes le travail de groupe, tu fais ranger les téléphones et tu reprends la notion en cours dialogué classique avec toute la classe.", "Le calme revient, mais tu renonces à l'objectif du travail de groupe au lieu de l'organiser."],
  ['p', "Tu arrêtes la classe, tu rappelles la production attendue, tu attribues un rôle à chacun et tu fixes un point d'étape ; pour les deux téléphones, tu appliques le règlement intérieur.", "Un travail de groupe fonctionne avec un objectif clair, des rôles et un point d'étape. La règle sur le téléphone vise les élèves concernés."],
  ['e', "Tu arrêtes la classe, tu rappelles la production attendue et, pour l'exemple, tu confisques les téléphones de tous les élèves jusqu'à la fin de l'heure.", "Une mesure collective punit des élèves qui n'ont rien fait. Les punitions doivent être individuelles."],
  ['e', "Tu passes de groupe en groupe pour relancer chacun, sans arrêter la classe : le bruit fait partie du travail de groupe.", "Sans arrêt collectif ni rôles, tu cours après chaque groupe et le désordre continue."]
], r: { A: ['On arrête les groupes, cours classique.', 'Dommage...'], B: ['Un rôle pour chacun. Point dans 10 min.', 'Je suis secrétaire !'], C: ['Tous les téléphones sur mon bureau.', 'J\'ai rien fait, moi !'], D: ['Allez, on s\'y remet...', 'Ouais, ouais...'] } });

R('tp-produits-manges', { c: [
  ['e', "Tu fais un point calme avec les élèves concernés et tu exiges qu'ils remboursent les fruits au restaurant d'application dès le lendemain.", "Exiger un remboursement n'est pas une punition prévue par le règlement intérieur."],
  ['p', "Tu fais un point calme avec les élèves concernés sur l'hygiène et le respect des clients, tu informes le DDFPT et tu appliques la punition prévue par le règlement intérieur.", "Tu relies l'incident aux exigences du métier, tu informes le DDFPT qui gère le plateau technique, et la suite reste dans le cadre."],
  ['e', "Tu fais un point calme avec les élèves concernés, puis tu mets zéro au TP à tout le groupe pour marquer le coup.", "Une note ne sanctionne pas un comportement, et une punition collective touche des élèves qui n'y sont pour rien."],
  ['a', "Tu fais un point calme avec les élèves concernés sur l'hygiène et le respect des clients, et tu en restes là puisqu'ils ont compris.", "Le rappel est bon, mais le DDFPT doit savoir que des produits destinés à la vente ont disparu."]
], r: { A: ['Vous rembourserez demain.', 'Avec quel argent ?'], B: ['Ces produits sont pour des clients. J\'informe le DDFPT.', 'D\'accord, désolé.'], C: ['Zéro pour tout le groupe.', 'Moi j\'ai rien mangé !', 2], D: ['Bon, vous avez compris.', 'Ouf.'] } });

R('prof-telephone-emi', { d: 'cdi', c: [
  ['a', "Tu ranges ton téléphone et tu expliques calmement que l'interdiction du règlement concerne les élèves, pas les adultes.", "C'est exact, mais tu passes à côté de l'occasion : la remarque est un bon point de départ pour la séance."],
  ['e', "Tu gardes ton téléphone en main et tu expliques que tu attends un appel important, ce qui n'a rien à voir.", "Tu ne reconnais pas la contradiction et tu perds en crédibilité sur le sujet même de la séance."],
  ['p', "Tu reconnais simplement la contradiction, tu ranges ton téléphone et tu t'en sers comme exemple pour lancer la discussion sur le temps d'écran.", "Reconnaître son erreur renforce la crédibilité, et l'exemple sert directement l'objectif de la séance."],
  ['e', "Tu ranges ton téléphone et tu donnes une punition à l'élève pour sa remarque insolente devant la classe.", "La remarque était fondée et pas insultante. La punir montre que la règle ne vaut que pour les élèves."]
], r: { A: ['La règle, c\'est pour les élèves.', 'Facile...'], B: ['J\'attends un appel important.', 'Nous aussi, parfois !'], C: ['Tu as raison. Parlons-en justement.', 'Ah, respect.'], D: ['Retenue pour insolence.', 'Mais c\'est vrai !'] } });

R('remplacement-pied-leve', { c: [
  ['e', "Tu fais l'appel, puis tu les laisses partir comme d'habitude, puisqu'aucun travail n'a été laissé par le collègue.", "Les élèves sont sous ta responsabilité pendant l'heure : on ne les libère pas sans l'accord de la direction."],
  ['a', "Tu fais l'appel et tu les laisses s'occuper comme ils le souhaitent, en surveillant la salle jusqu'à la sonnerie.", "La surveillance est assurée, mais l'heure est perdue pour les apprentissages."],
  ['e', "Tu fais l'appel, puis tu emmènes la classe dans la cour pour qu'ils prennent l'air en attendant la sonnerie.", "Changer de lieu sans l'accord de la vie scolaire complique la surveillance et l'heure reste perdue."],
  ['p', "Tu fais l'appel, tu proposes un travail utile (méthode, révision, lecture) et tu laisses au collègue un mot sur ce qui a été fait.", "Tu assures la continuité : présence vérifiée, heure utile, information du collègue."]
], r: { A: ['Bon, vous pouvez partir.', 'Trop bien !'], B: ['Faites ce que vous voulez.', 'Je joue alors.'], C: ['Allez, tous dans la cour.', 'Ouais !'], D: ['On fait de la méthode aujourd\'hui.', 'Bon, d\'accord.'] } });

R('petition-intervenant', { d: 'cdi', c: [
  ['e', "Tu le remercies et tu le laisses faire signer la pétition en classe, mais pas à l'entrée de la cantine.", "La pétition est un acte militant : elle n'a sa place ni en classe ni ailleurs dans l'établissement."],
  ['p', "Tu le remercies, tu lui rappelles qu'aucune pétition ni action militante n'est possible auprès des élèves dans l'établissement, et tu en informes le chef d'établissement.", "L'intervention est validée dans un cadre éducatif, pas militant. Le chef d'établissement doit savoir ce que prévoyait l'association."],
  ['a', "Tu le remercies et tu lui demandes de ne pas faire signer la pétition, sans en parler ensuite à la direction.", "Tu poses la bonne limite, mais la direction doit être informée puisqu'il comptait aller aussi à la cantine."],
  ['e', "Tu le remercies et tu lui demandes de ne faire signer que les élèves majeurs, qui sont libres de leurs choix.", "Majeurs ou non, les élèves ne peuvent pas être sollicités pour une action militante dans l'établissement."]
], r: { A: ['En classe, d\'accord, pas à la cantine.', 'Parfait !', 'visiteur'], B: ['Merci. Pas de pétition ici, j\'informe la direction.', 'Je comprends.', 'visiteur'], C: ['Pas de pétition, s\'il vous plaît.', 'Bon, d\'accord.', 'visiteur'], D: ['Seulement les majeurs, alors.', 'Très bien !', 'visiteur'] } });

// ===================== GESTION =====================
R('eleve-filme', { d: 'salle_classe3', c: [
  ['a', "Tu lui demandes calmement de ranger son téléphone et tu poursuis le cours sans autre suite, pour ne pas donner d'importance à la scène.", "Tu évites l'escalade, mais une vidéo d'un enseignant peut être diffusée : il faut traiter la situation après l'heure."],
  ['e', "Tu lui demandes son téléphone, tu ouvres sa galerie pour supprimer la vidéo, puis tu le lui rends en fin d'heure.", "Tu ne fouilles pas le téléphone d'un élève : c'est une atteinte à sa vie privée."],
  ['p', "Tu lui demandes calmement de te remettre son téléphone selon le règlement intérieur, tu poursuis le cours, puis tu informes le CPE ; si la vidéo a pu circuler, le chef d'établissement est saisi.", "Calme, application du règlement, information du CPE et de la direction : la diffusion d'une vidéo peut avoir des suites disciplinaires et pénales."],
  ['e', "Tu lui demandes calmement de te remettre son téléphone et tu appelles toi-même sa famille le soir pour qu'elle supprime la vidéo.", "Tu sautes le CPE et la direction, qui doivent décider des suites si une vidéo a été prise ou diffusée."]
], r: { A: ['Range ton téléphone.', 'OK, OK.'], B: ['Donne. Je supprime la vidéo.', 'Vous avez pas le droit !'], C: ['Ton téléphone, s\'il te plaît. On en parle après.', 'Bon...'], D: ['J\'appellerai tes parents ce soir.', 'Pfff.'] },
  suite: { t: "Le lendemain, un collègue te dit qu'une courte vidéo de ton cours circule sur un réseau social. Que fais-tu ?", c: [
    ['p', "Tu en informes le chef d'établissement le jour même : il peut engager une procédure, demander le retrait, et tu bénéficies de la protection fonctionnelle.", "La diffusion d'images d'un personnel relève de la direction ; la protection fonctionnelle peut être accordée, y compris sans demande quand les faits sont établis."],
    ['e', "Tu demandes à l'élève de retirer la vidéo et tu considères l'affaire close s'il le fait.", "Le retrait ne suffit pas : la diffusion doit être signalée pour qu'une suite soit donnée et que tu sois protégé."],
    ['a', "Tu en parles au CPE et tu attends de voir si la vidéo prend de l'ampleur avant d'aller plus loin.", "Le CPE est un bon relais, mais c'est le chef d'établissement qui doit être saisi, sans attendre."]
  ] } });

R('insolence', { d: 'salle_classe2', c: [
  ['e', "Tu lui réponds sur le même ton pour le remettre à sa place tout de suite, devant la classe qui attend ta réaction.", "L'escalade publique fait de l'incident un affrontement, que tu risques de perdre."],
  ['p', "Tu signifies calmement que ce ton n'est pas acceptable et que vous en parlerez en fin d'heure, tu relances le cours, puis entretien et punition prévue par le règlement.", "Recadrage bref, cours qui continue, entretien et punition à froid : l'autorité passe par le calme et la suite donnée."],
  ['a', "Tu l'exclus immédiatement du cours, accompagné par un délégué à la vie scolaire, sans entretien ni rapport ensuite.", "L'exclusion ponctuelle peut se justifier, mais elle demande toujours un rapport écrit au CPE et au chef d'établissement."],
  ['e', "Tu signifies calmement que ce ton n'est pas acceptable, puis tu lui mets un zéro au prochain devoir pour qu'il comprenne.", "Une note ne sanctionne pas un comportement : c'est interdit par la circulaire de 2014."]
], r: { A: ['Tu me parles autrement, toi !', 'Oh là, il s\'énerve !', 9], B: ['Ce ton, non. On en parle à la fin.', '... OK.'], C: ['Dehors, avec Lucas.', 'Avec plaisir.'], D: ['Zéro au prochain devoir.', 'C\'est pas juste !'] },
  suite: { t: "En fin d'heure, l'élève reste et te dit : « Désolé, mon père est à l'hôpital, je dors pas en ce moment. » Que fais-tu ?", c: [
    ['p', "Tu l'écoutes, tu maintiens la punition mais en la réduisant si tu le juges juste, et tu en informes discrètement le CPE et le professeur principal.", "Tu prends en compte la situation sans effacer la règle, et l'équipe peut l'accompagner."],
    ['e', "Tu annules toute suite : sa situation explique tout.", "La règle doit rester, même adaptée. Et l'équipe doit être informée pour l'aider."],
    ['a', "Tu l'écoutes et tu maintiens la punition telle quelle, sans en parler à personne.", "La cohérence est là, mais sa situation mérite d'être signalée au CPE et au professeur principal."]
  ] } });

R('insultes-bousculade', { c: [
  ['e', "Tu sors chercher de l'aide à la vie scolaire, en demandant à la classe de rester assise en attendant ton retour.", "Tu laisses la classe sans surveillance au moment où un conflit physique est en cours."],
  ['p', "Tu interviens fermement par la voix, tu sépares les élèves sans t'exposer, tu fais prévenir la vie scolaire par un délégué et tu rédiges un rapport le jour même.", "Tu restes avec la classe, tu fais venir du renfort et tu permets la suite disciplinaire par un rapport écrit."],
  ['a', "Tu interviens fermement par la voix, tu sépares les élèves et tu reprends le cours, sans rien signaler ensuite.", "La situation est calmée, mais une violence physique doit être signalée : le chef d'établissement doit engager une procédure."],
  ['e', "Tu interviens fermement par la voix, tu sépares les élèves et tu leur demandes de régler ça entre eux à la récréation.", "Renvoyer le conflit à la récréation l'encourage, et une violence physique doit être signalée."]
], r: { A: ['Restez assis, je reviens !', 'Ils continuent !', 9], B: ['STOP ! Vous deux, séparés. Lucas, la vie scolaire.', '...', 'cible'], C: ['Séparés. On reprend.', 'C\'est fini ?', 'cible2'], D: ['Réglez ça à la récré.', 'Tu vas voir à la récré...', 'cible'] } });

R('classe-voisine', { d: 'salle_classe2', c: [
  ['a', "Tu préviens la vie scolaire par téléphone que la classe voisine semble difficile, sans quitter ta propre classe.", "C'est sûr pour ta classe, mais une courte présence à la porte du collègue aurait suffi à calmer, et il faudra lui en parler ensuite."],
  ['e', "Tu entres dans la classe voisine et tu reprends toi-même les élèves en main devant ton collègue, d'une voix forte.", "Tu désavoues ton collègue devant ses élèves, ce qui l'affaiblira la prochaine fois."],
  ['p', "Tu donnes une consigne à ta classe, tu passes quelques secondes à la porte du collègue pour proposer ton aide, et tu lui proposes d'en parler plus tard.", "Une présence brève et discrète aide sans désavouer, et l'échange entre collègues prépare la suite."],
  ['e', "Tu ne fais rien sur le moment et tu en parles au chef d'établissement en fin de journée, pour qu'il voie ce qui se passe dans cette classe.", "Aller voir la direction avant d'en parler au collègue, sans l'aider sur le moment, n'est ni solidaire ni efficace."]
], r: { A: ['(au téléphone) La classe d\'à côté...', 'Ça crie toujours.', 5], B: ['(chez le voisin) SILENCE, TOUT LE MONDE !', 'C\'est qui lui ?', 11], C: ['Travaillez, je reviens dans une minute.', 'Ça s\'est calmé.', 5], D: ['...', 'Ils vont casser un truc.', 5] } });

R('groupe-whatsapp', { d: 'salle_classe3', c: [
  ['p', "Tu refuses gentiment, tu expliques pourquoi et tu leur indiques la messagerie de l'ENT pour te poser des questions sur les devoirs.", "Les échanges avec les élèves passent par les outils de l'établissement, qui protègent tout le monde."],
  ['e', "Tu acceptes, à condition que le groupe serve uniquement aux devoirs et que tu ne réponds qu'en semaine.", "Un groupe privé avec des élèves sort du cadre professionnel, quelles que soient les règles que tu fixes."],
  ['e', "Tu acceptes, et tu nommes un délégué administrateur du groupe pour qu'il en assure la modération.", "Tu confies à un élève une responsabilité qui ne lui revient pas, dans un outil hors du cadre de l'établissement."],
  ['a', "Tu refuses gentiment, sans donner d'explication ni proposer d'autre moyen de te joindre.", "Le refus est juste, mais les élèves ont besoin de savoir par où te contacter."]
], r: { A: ['Non, mais il y a l\'ENT pour ça.', 'Ah, d\'accord.'], B: ['D\'accord, mais seulement la semaine.', 'Super !'], C: ['Lina sera administratrice.', 'Trop bien, c\'est moi la cheffe !', 0], D: ['Non.', 'Mais pourquoi ?'] } });

R('refus-balayer', { c: [
  ['a', "Tu lui donnes la punition prévue par le règlement intérieur, sans revenir sur le propos qu'il a tenu à sa camarade.", "La punition est légitime, mais le propos sexiste doit être relevé et expliqué."],
  ['e', "Tu demandes à sa camarade de balayer à sa place pour finir à l'heure, et tu lui parleras plus tard.", "Tu valides le propos sexiste et tu punis la camarade à sa place."],
  ['p', "Tu réagis tout de suite : les tâches sont les mêmes pour tous et font partie du métier, le propos sexiste n'est pas acceptable ; il balaie son poste, puis entretien et CPE.", "Tu tiens la règle et tu traites le propos sexiste, en lien avec les exigences professionnelles."],
  ['e', "Tu balaies toi-même son poste pour éviter le conflit, et tu lui feras la remarque au prochain TP.", "Tu évites le conflit au prix de la règle, et le propos reste sans réponse."]
], r: { A: ['Punition.', 'Pour un balai ?'], B: ['Inès, tu peux le faire ?', 'Encore moi...', 'cible2'], C: ['Chacun son poste. Et ce propos est inacceptable.', 'Bon... je balaie.'], D: ['Je m\'en occupe.', 'Merci monsieur !'] } });

R('cadeau-journal', { d: 'salle_profs', c: [
  ['e', "Tu acceptes la tablette, puisqu'elle servira surtout en classe pour lire le journal avec les élèves.", "Un cadeau personnel lié à une décision professionnelle est un conflit d'intérêts, quel que soit son usage."],
  ['a', "Tu refuses la tablette, sans en parler à personne, et tu poursuis le projet presse si tu le trouves utile.", "Le refus est juste, mais la direction doit savoir qu'une telle offre a été faite."],
  ['e', "Tu acceptes la tablette au nom de l'établissement, en la déposant au CDI pour tous les élèves.", "La contrepartie reste liée à ta décision d'abonner la classe : c'est au chef d'établissement de décider d'un partenariat."],
  ['p', "Tu refuses la tablette, tu en informes le chef d'établissement et, si le projet a un intérêt pédagogique, tu le mènes dans un cadre transparent.", "Pas de contrepartie personnelle, information de la direction, projet mené en transparence."]
], r: { A: ['J\'accepte, pour la classe.', 'Parfait !', 'visiteur'], B: ['Non merci.', 'Dommage.', 'visiteur'], C: ['Je la donne au CDI.', 'Le proviseur est au courant ?', 'visiteur'], D: ['Je refuse, et j\'en parle au proviseur.', 'Très bien.', 'visiteur'] } });

R('opinions-politiques', { d: 'salle_classe2', c: [
  ['e', "Tu donnes ton avis en précisant bien que c'est seulement ton opinion personnelle et qu'ils sont libres d'en penser autre chose.", "La précaution ne change rien : un enseignant est tenu à la neutralité devant ses élèves."],
  ['a', "Tu refuses de répondre en rappelant ta neutralité, puis tu reprends le cours prévu sans plus d'explication.", "La neutralité est respectée, mais la curiosité des élèves pouvait devenir un travail sur les élections."],
  ['p', "Tu expliques que tu es tenu à la neutralité et que tu ne donneras pas ton avis, puis tu proposes de travailler sur le fonctionnement des élections à partir de sources variées.", "Neutralité respectée et curiosité transformée en apprentissage."],
  ['e', "Tu donnes ton avis sans dire pour qui tu votes, en expliquant seulement ce que tu penses du candidat cité.", "Juger un candidat devant ses élèves reste un manquement à la neutralité."]
], r: { A: ['C\'est juste mon avis, hein.', 'Donc vous votez pour lui !', 1], B: ['Je suis neutre. On reprend.', 'Pfff.'], C: ['Je reste neutre. Mais étudions les élections.', 'Ah, ça peut être intéressant.'], D: ['Ce candidat, je le trouve...', 'Je vais le dire à mes parents !', 1] } });

R('dort-lundi', { d: 'salle_classe3', c: [
  ['a', "Tu le réveilles discrètement et tu écris un mot dans le carnet pour informer la famille de ses endormissements.", "La famille est informée, mais la répétition chaque lundi mérite un échange avec l'élève et l'équipe."],
  ['e', "Tu le réveilles d'une voix forte devant toute la classe, pour qu'il comprenne que ce n'est pas acceptable.", "L'humiliation ne règle rien et peut cacher une difficulté réelle."],
  ['e', "Tu le laisses dormir, puisqu'il ne dérange personne, et tu en parleras s'il recommence la semaine prochaine.", "Il recommence déjà chaque lundi : laisser dormir, c'est renoncer à l'élève."],
  ['p', "Tu le réveilles discrètement et tu le remets au travail, puis tu échanges avec lui en fin d'heure et tu partages ton observation avec le professeur principal et le CPE.", "Discrétion, échange individuel et partage en équipe permettent de comprendre la cause."]
], r: { A: ['(discrètement) Un mot pour tes parents.', 'Pardon...'], B: ['DEBOUT !', 'Hihi !', 8], C: ['...', 'Il ronfle !', 8], D: ['(doucement) On s\'y remet ? On parle après.', 'Oui... merci.'] } });

R('photo-modele-soin', { c: [
  ['p', "Tu interviens tout de suite : il supprime la photo devant toi sans que tu touches son téléphone, tu t'excuses auprès du modèle et tu informes le CPE et le DDFPT.", "Réaction immédiate, respect du droit à l'image du client, information des bons interlocuteurs."],
  ['e', "Tu interviens tout de suite : tu prends son téléphone et tu supprimes toi-même la photo, puis tu le lui rends.", "Tu n'as pas à manipuler le téléphone d'un élève : demande-lui de supprimer la photo devant toi."],
  ['a', "Tu attends la fin de la séance pour lui demander de supprimer la photo, sans gêner le soin en cours.", "La photo doit être supprimée tout de suite : le modèle n'a pas donné son accord."],
  ['e', "Tu interviens tout de suite pour qu'il supprime la photo, puis tu en parles uniquement au modèle pour le rassurer.", "Le modèle est rassuré, mais l'incident doit remonter au CPE et au DDFPT."]
], r: { A: ['Supprime-la devant moi. Toutes mes excuses, madame.', 'C\'est fait.'], B: ['Donne, je la supprime.', 'Touchez pas à mon tel !'], C: ['...', 'Clic clic...'], D: ['Supprime. Madame, c\'est réglé.', 'OK.'] } });

// ===================== APPRENTISSAGE =====================
R('comprends-rien', { d: 'salle_classe2', c: [
  ['e', "Tu lui rappelles devant ses voisins que s'il écoutait mieux en cours, il comprendrait ces exercices.", "Le reproche renforce son sentiment d'échec et ne l'aide pas à démarrer."],
  ['p', "Tu t'approches, tu lui demandes ce qu'il a déjà compris, tu découpes l'exercice en une première étape à sa portée et tu reviens vérifier quelques minutes plus tard.", "Partir de ce qu'il sait et lui donner une étape réussissable relance l'engagement."],
  ['a', "Tu t'approches et tu lui donnes directement la correction de la première question pour qu'il puisse avancer.", "Il avance, mais sans avoir compris : la difficulté reviendra."],
  ['e', "Tu t'approches et tu lui proposes de faire l'exercice à la maison, à son rythme, pour qu'il soit plus tranquille.", "Renvoyer le travail à la maison laisse seul l'élève qui a justement besoin d'aide."]
], r: { A: ['Si tu écoutais...', 'Voilà, je suis nul.'], B: ['Qu\'est-ce que tu as compris ? On commence par ça.', 'Ah, ça je sais faire.'], C: ['Voilà la réponse.', 'OK...'], D: ['Fais-le chez toi.', 'Personne peut m\'aider.'] } });

R('fini-trop-vite', { d: 'salle_classe3', c: [
  ['a', "Tu lui demandes d'aider un camarade en difficulté le temps que les autres terminent.", "Expliquer peut l'enrichir, mais pas à chaque fois : il a aussi droit à un défi pour progresser."],
  ['e', "Tu lui donnes cinq exercices du même type en plus, pour qu'il reste occupé jusqu'à la fin.", "Plus de la même chose ne fait pas progresser un élève qui a déjà réussi."],
  ['p', "Tu lui proposes une tâche d'approfondissement préparée à l'avance, comme un problème plus complexe ou une explication à rédiger.", "Prévoir un prolongement permet à chacun de progresser."],
  ['e', "Tu lui demandes d'attendre en silence que les autres aient terminé, sans déranger ses voisins.", "L'ennui fait revenir le bavardage, et l'élève ne progresse pas."]
], r: { A: ['Aide Lucas, s\'il te plaît.', 'OK...'], B: ['Cinq de plus.', 'Encore les mêmes ?'], C: ['J\'ai un défi pour toi.', 'Ah, intéressant !'], D: ['Attends en silence.', 'Je m\'ennuie...'] } });

R('retour-absence', { d: 'salle_classe2', c: [
  ['e', "Tu lui dis de récupérer les cours d'un camarade et de te poser ses questions avant le contrôle de la semaine prochaine.", "Trois semaines de retard ne se rattrapent pas seul en quelques jours."],
  ['a', "Tu le dispenses du contrôle de la semaine prochaine pour qu'il ait le temps de rattraper.", "Tu allèges, mais il faut un plan de rattrapage et une évaluation plus tard."],
  ['e', "Tu maintiens le contrôle à l'identique pour lui, puisque la date était connue de toute la classe.", "Il n'a pas eu les cours : l'évaluer comme les autres n'est pas juste."],
  ['p', "Tu fais le point avec lui, tu lui donnes l'essentiel du chapitre et un plan de rattrapage réaliste, et tu adaptes la date ou le contenu de son contrôle.", "Faire le point, prioriser et adapter l'évaluation permet un rattrapage réaliste."]
], r: { A: ['Prends les cours de Léa.', 'Tout ça ?'], B: ['Tu es dispensé.', 'Et après ?'], C: ['Le contrôle est maintenu.', 'Je vais rater...'], D: ['On fait un plan ensemble.', 'Merci, je me sens moins perdu.'] } });

R('pas-avenir', { c: [
  ['p', "Tu l'écoutes, tu l'aides à repérer ce qu'il aime et sait faire, tu lui proposes un métier lié à ses intérêts et tu suggères un rendez-vous avec le psychologue de l'Éducation nationale.", "Partir de ses intérêts et l'orienter vers le psychologue de l'Éducation nationale, spécialiste de l'orientation, redonne une perspective."],
  ['a', "Tu le rassures en lui disant que tout le monde peut réussir, puis tu passes voir un autre élève.", "Le message est bienveillant, mais sans action concrète il ne change rien."],
  ['e', "Tu l'écoutes et tu lui conseilles d'en parler à l'assistant social, qui pourra l'aider à trouver une voie.", "L'orientation relève plutôt du psychologue de l'Éducation nationale et du professeur principal."],
  ['e', "Tu choisis un métier à sa place pour qu'il fasse quand même l'exercice demandé.", "L'exercice est fait, mais sans sens pour lui."]
], r: { A: ['Qu\'est-ce que tu aimes faire ?', 'Euh... réparer des scooters.'], B: ['Tout le monde peut réussir !', 'Mouais.'], C: ['Va voir l\'assistante sociale.', 'Pourquoi elle ?'], D: ['Tiens, prends boulanger.', 'J\'aime pas ça.'] } });

R('oeuvre-pas-pour-moi', { d: 'salle_classe3', c: [
  ['a', "Tu lui réponds avec conviction qu'il se trompe et que tout le monde peut aimer les classiques.", "L'intention est bonne, mais il faut lui donner une raison et un accès concret à l'œuvre."],
  ['p', "Tu prends la remarque au sérieux, tu montres ce que l'œuvre dit de situations qu'ils connaissent et tu leur proposes une lecture jouée.", "Faire le lien avec leur vécu et entrer par le jeu rend l'œuvre accessible."],
  ['e', "Tu prends la remarque au sérieux et tu remplaces l'œuvre par un roman contemporain plus proche d'eux.", "Renoncer à l'œuvre confirme l'idée qu'elle n'est pas pour eux."],
  ['e', "Tu réponds simplement que l'œuvre est au programme et qu'il faudra l'étudier, que ça plaise ou non.", "L'argument d'autorité ne répond pas au sentiment d'exclusion."]
], r: { A: ['Tout le monde peut aimer !', 'Pas moi.'], B: ['Un amour impossible, ça vous parle ? On joue la scène.', 'Ah ouais, en fait...'], C: ['On change de livre.', 'Vous voyez !'], D: ['C\'est au programme.', 'Super...'] } });

R('copies-identiques', { d: 'salle_classe2', c: [
  ['e', "Tu mets zéro aux deux copies et tu leur rends sans commentaire, pour qu'ils comprennent d'eux-mêmes.", "Une fraude se constate et s'explique ; le zéro sans échange ne permet pas de savoir qui a copié."],
  ['a', "Tu divises la note obtenue en deux entre les deux élèves, puisqu'ils ont fait le travail à deux.", "La mesure est arbitraire et ne repose sur aucune règle."],
  ['p', "Tu reçois les deux élèves séparément pour comprendre, tu leur fais refaire une évaluation équivalente et tu appliques ce que prévoit le règlement en cas de fraude.", "Entendre chacun, vérifier les acquis et appliquer la règle : c'est juste et formateur."],
  ['e', "Tu reçois les deux élèves ensemble devant la classe pour qu'ils s'expliquent sur ces copies identiques.", "La confrontation publique humilie et ne permet pas d'établir les faits."]
], r: { A: ['Zéro.', 'Mais j\'ai rien copié !', 'cible'], B: ['Note divisée par deux.', 'C\'est lui qui a copié !', 'cible2'], C: ['Je vous vois chacun après le cours.', 'D\'accord...'], D: ['Expliquez-vous devant tout le monde.', 'C\'est la honte...', 'cible2'] } });

R('devoir-ia', { d: 'cdi', c: [
  ['e', "Tu mets zéro en écrivant « fait par une IA » sur la copie, puisque le style ne lui ressemble pas.", "Un soupçon n'est pas une preuve. Il faut d'abord échanger avec l'élève."],
  ['a', "Tu ne notes pas ce devoir et tu décides que tous les devoirs se feront désormais en classe.", "Tu évites le problème, mais tu ne traites pas la situation de cet élève."],
  ['e', "Tu notes normalement, puisque tu ne peux rien prouver, et tu n'en parles pas à l'élève.", "Fermer les yeux ne l'aide pas à apprendre et crée une injustice."],
  ['p', "Tu l'invites à t'expliquer oralement sa démarche et quelques passages, sans l'accuser, puis tu appliques les règles d'usage de l'IA fixées en début d'année.", "L'échange oral vérifie les acquis sans accuser, et des règles annoncées permettent d'en tirer les conséquences."]
], r: { A: ['Zéro, c\'est une IA.', 'Vous pouvez pas le prouver !'], B: ['Désormais, tout en classe.', 'Tout le monde est puni ?'], C: ['...', 'Trop facile.'], D: ['Explique-moi ce passage.', 'Euh... j\'ai un peu utilisé ChatGPT.'] } });

R('classe-heterogene', { d: 'salle_classe3', c: [
  ['a', "Tu crées des groupes de niveau fixes pour toute l'année, avec un programme différent pour chacun.", "Des groupes figés enferment les élèves dans un niveau. Mieux vaut des groupes souples selon les besoins."],
  ['p', "Tu organises la séance autour d'un même objectif avec des tâches graduées, des aides à disposition et des prolongements, et tu circules auprès de ceux qui en ont besoin.", "Un objectif commun, des chemins différents : chacun progresse."],
  ['e', "Tu fais cours pour le niveau moyen, en acceptant qu'une partie de la classe s'ennuie et qu'une autre décroche.", "Tu perds deux tiers de la classe."],
  ['e', "Tu avances au rythme des meilleurs élèves pour être sûr de terminer le programme dans les temps.", "Le programme avance, mais un tiers de la classe ne suit plus."]
], r: { A: ['Groupes fixes pour l\'année.', 'On est le groupe des nuls ?'], B: ['Même objectif, trois niveaux de défi.', 'Je prends le niveau 2 !'], C: ['On fait pour la moyenne.', 'C\'est trop simple...'], D: ['On accélère.', 'Attendez...'] } });

R('eleve-allophone', { d: 'salle_classe2', c: [
  ['p', "Tu contactes le dispositif UPE2A ou le CASNAV, tu adaptes tes supports (images, vocabulaire clé, consignes simples) et tu l'associes à un camarade bienveillant.", "Le dispositif d'accueil des allophones accompagne l'élève et toi, et l'adaptation des supports l'inclut tout de suite."],
  ['e', "Tu attends qu'il progresse en français à l'UPE2A avant de vraiment l'intégrer à tes cours.", "Il doit participer à la classe dès maintenant : c'est aussi en classe qu'il apprend le français."],
  ['a', "Tu traduis tout ton cours avec un traducteur automatique, sans autre adaptation.", "Ça dépanne, mais c'est lourd et ça ne l'aide pas à apprendre le français."],
  ['e', "Tu demandes à l'assistant social de trouver une solution pour sa scolarité.", "La scolarité des élèves allophones relève de l'UPE2A et du CASNAV, pas de l'assistant social."]
], r: { A: ['Voici des images et les mots clés. Léo va t\'aider.', 'Merci !'], B: ['On verra plus tard.', '...'], C: ['Je traduis tout.', '...'], D: ['Je vois avec l\'assistante sociale.', '...'] } });

R('decrochage', { d: 'salle_classe3', c: [
  ['e', "Tu respectes son choix : il aura bientôt 18 ans et c'est à lui de décider s'il veut continuer.", "Un décrochage se prévient : l'équipe a des moyens d'agir."],
  ['a', "Tu lui fais part de ton inquiétude à son retour, sans prévenir l'équipe pour ne pas trahir sa confiance.", "L'échange est utile, mais l'équipe doit être alertée."],
  ['p', "Tu en parles rapidement au CPE et au professeur principal pour que la situation soit étudiée en équipe, et tu échanges avec l'élève lors de sa prochaine présence.", "Le groupe de prévention du décrochage existe pour ça, et l'échange direct compte aussi."],
  ['e', "Tu signales ses absences à la vie scolaire, comme pour chaque élève, sans autre démarche.", "Les absences sont notées, mais le risque de décrochage doit être signalé en tant que tel."]
], r: { A: ['C\'est ton choix.', 'Ouais, je vais arrêter.'], B: ['Je m\'inquiète pour toi.', 'Ça va...'], C: ['On en parle ? J\'en ai parlé au CPE.', 'Bon... d\'accord.'], D: ['...', '...'] },
  suite: { t: "Deux semaines plus tard, l'élève revient et te dit qu'il veut quitter le lycée pour travailler tout de suite. Que fais-tu ?", c: [
    ['p', "Tu l'écoutes et tu l'orientes vers le psychologue de l'Éducation nationale et le CPE, qui peuvent lui présenter les solutions (changement de voie, apprentissage, dispositif de raccrochage).", "Écouter et ouvrir des pistes concrètes avec les bons acteurs."],
    ['e', "Tu lui dis qu'il fait une grosse erreur et qu'il le regrettera.", "Le jugement ferme la porte au dialogue."],
    ['a', "Tu lui conseilles de finir l'année et d'y réfléchir pendant les vacances.", "C'est raisonnable, mais il a besoin d'accompagnement maintenant."]
  ] } });

// ===================== VALEURS =====================
R('refus-voltaire', { d: 'salle_classe2', c: [
  ['e', "Tu lui proposes une autre œuvre pour cette séquence, afin d'éviter un conflit avec lui et sa famille.", "Aucune conviction ne permet de se dispenser d'un enseignement."],
  ['a', "Tu rappelles que l'enseignement est obligatoire, sans plus d'explication, et tu commences la séance.", "La règle est juste, mais il faut aussi expliquer pourquoi étudier n'est pas adhérer."],
  ['p', "Tu expliques qu'étudier une œuvre n'est pas y adhérer, tu rappelles que l'enseignement est obligatoire, et tu informes le CPE et le chef d'établissement.", "Explication, rappel du cadre et information de la direction en cas de contestation d'enseignement."],
  ['e', "Tu expliques qu'étudier une œuvre n'est pas y adhérer, et tu en informes seulement sa famille par un mot dans le carnet.", "La contestation d'enseignement doit être signalée à la direction, qui gère le lien avec la famille."]
], r: { A: ['Tu liras autre chose.', 'Moi aussi alors !', 6], B: ['C\'est obligatoire.', 'Je viendrai pas.'], C: ['Étudier, ce n\'est pas adhérer. Et c\'est obligatoire.', 'Bon... je vais essayer.'], D: ['J\'écris à tes parents.', 'Ils sont d\'accord avec moi.'] },
  suite: { t: "Le lendemain, son père demande un rendez-vous pour exiger que son fils soit dispensé. Que fais-tu ?", c: [
    ['p', "Tu acceptes le rendez-vous avec le chef d'établissement présent, pour expliquer la démarche et rappeler que l'enseignement est obligatoire.", "Un rendez-vous cadré, avec la direction, explique sans céder."],
    ['e', "Tu refuses le rendez-vous : le programme n'a pas à être discuté.", "Le dialogue avec les familles fait partie du métier, même pour rappeler une règle."],
    ['a', "Tu reçois le père seul pour lui expliquer la démarche.", "L'explication est bonne, mais face à une contestation, la présence de la direction protège et appuie."]
  ] } });

R('propagande-climat', { d: 'bureau', c: [
  ['a', "Tu laisses le chef d'établissement répondre seul aux parents, sans t'impliquer davantage.", "La direction est en première ligne, mais elle a besoin de tes éléments pédagogiques."],
  ['e', "Tu réponds toi-même aux parents par mail, en défendant ton engagement personnel pour la planète.", "Tu confirmes l'accusation en parlant d'engagement personnel, et tu court-circuites la direction."],
  ['p', "Tu prépares avec le chef d'établissement une réponse appuyée sur le programme et les données scientifiques, en distinguant les faits des choix politiques.", "Le programme et la science fondent ton cours ; sur les choix politiques, tu restes neutre."],
  ['e', "Tu supprimes la partie sur le climat de ta séquence l'an prochain, pour éviter de nouvelles plaintes.", "Renoncer au programme sous la pression n'est pas acceptable."]
], r: { A: ['Je vous laisse gérer.', 'J\'aurai besoin de vos documents.', 'visiteur'], B: ['Je leur réponds directement.', 'Attendez, passons par moi.', 'visiteur'], C: ['Voici le programme et les sources.', 'Parfait, on répond ensemble.', 'visiteur'], D: ['Je retire ce chapitre.', 'Il est au programme pourtant.', 'visiteur'] } });

R('coran-proselytisme', { d: 'bureau', c: [
  ['p', "Tu informes le chef d'établissement, tu lui expliques la démarche historique (un texte étudié comme source) et vous proposez ensemble une rencontre au parent.", "La démarche historique est au programme ; la direction appuie et organise le dialogue."],
  ['e', "Tu retires le document et tu t'excuses auprès du parent, pour apaiser la situation.", "Étudier un texte comme source n'est pas du prosélytisme : retirer le document donne raison à une contestation infondée."],
  ['a', "Tu dispenses l'élève de ce devoir, sans en parler à personne, pour éviter le conflit.", "Tu évites le conflit, mais tu crées une exception et la direction n'est pas informée."],
  ['e', "Tu réponds au parent par écrit qu'il n'a pas à juger ton cours et que tu maintiens le devoir.", "Le fond est juste, mais la forme ferme le dialogue et tu agis sans la direction."]
], r: { A: ['Je préviens le principal, on vous reçoit ensemble.', 'D\'accord, j\'écouterai.', 'visiteur'], B: ['Je retire le document.', 'Vous voyez que j\'avais raison.', 'visiteur'], C: ['Votre enfant est dispensé.', 'Merci.', 'visiteur'], D: ['Vous n\'avez pas à juger mon cours.', 'Je vais porter plainte !', 'visiteur'] } });

R('quitte-tp-conviction', { d: 'labo', c: [
  ['e', "Tu le laisses partir : c'est sa liberté de conscience, et tu en parleras avec lui au prochain cours.", "Un élève ne quitte pas la salle seul, et l'enseignement n'est pas facultatif."],
  ['a', "Tu le fais revenir et tu le laisses observer sans manipuler, sans autre suite.", "Il reste sous surveillance, mais l'objectif scientifique et le cadre ne sont pas expliqués."],
  ['e', "Tu le fais revenir et tu lui donnes une punition pour avoir quitté la salle, sans discuter.", "Tu sanctionnes sans expliquer le sens de l'activité."],
  ['p', "Tu le fais revenir sans le laisser seul hors de la salle, tu expliques l'objectif scientifique, tu rappelles que l'enseignement est obligatoire et tu informes le CPE.", "Sécurité, explication, cadre, et information du CPE pour une suite avec la famille."]
], r: { A: ['Vas-y.', 'Moi aussi je peux sortir ?', 5], B: ['Reviens, regarde seulement.', 'OK.'], C: ['Reviens. Retenue.', 'C\'est injuste.'], D: ['Reviens. Je t\'explique pourquoi on fait ça.', 'Bon, d\'accord.'] } });

R('maltraitance-animale-cap', { c: [
  ['a', "Tu préviens la vie scolaire, puis tu décides seul de ne plus faire participer ces élèves aux séances de découpe.", "La vie scolaire est prévenue, mais tu crées une dispense que rien ne permet : la découpe fait partie du diplôme."],
  ['p', "Tu fais prévenir la vie scolaire pour qu'elle prenne en charge les élèves sortis, tu reprends la séance, puis tu rédiges un rapport et tu proposes un échange sur le métier.", "La classe reste encadrée, les élèves sortis sont pris en charge, les insultes ont une suite, et le dialogue est ouvert."],
  ['e', "Tu les poursuis dans le couloir pour les faire revenir, en laissant la classe seule avec les couteaux.", "Tu laisses une classe sans surveillance en atelier."],
  ['e', "Tu les laisses partir et tu reprends la séance, puis tu signales leur absence à la fin de l'heure.", "Les élèves sortis doivent être pris en charge tout de suite, et les insultes signalées."]
], r: { A: ['Vous ne ferez plus de découpe.', 'Ils ont gagné, alors ?', 5], B: ['Lina, la vie scolaire. Les autres, on reprend.', 'J\'y vais.', 2], C: ['Revenez !', 'Le prof est parti !', 2], D: ['On continue.', 'Ils sont où ?', 2] } });

R('absences-religieuses', { d: 'salle_classe3', c: [
  ['e', "Tu acceptes les deux demandes, puisque la liberté religieuse doit être respectée à l'école.", "Une absence systématique le samedi est incompatible avec l'obligation d'assiduité, et ce n'est pas à toi d'autoriser."],
  ['p', "Tu les orientes vers le CPE : une absence ponctuelle pour une grande fête peut être autorisée par le chef d'établissement, pas une absence chaque samedi.", "Ce n'est pas à l'enseignant de décider. La réponse diffère selon que l'absence est ponctuelle ou systématique."],
  ['e', "Tu refuses les deux demandes, en expliquant que l'école est laïque et ne tient pas compte des religions.", "Des autorisations ponctuelles pour les grandes fêtes religieuses sont possibles."],
  ['a', "Tu leur demandes de faire une demande écrite, sans leur dire à qui ni ce qui est possible.", "Le circuit écrit est bon, mais il faut indiquer le CPE et expliquer la différence entre les deux demandes."]
], r: { A: ['D\'accord pour les deux.', 'Super !', 'cible2'], B: ['Voyez le CPE. Le samedi, ce sera non.', 'Je comprends.', 'cible2'], C: ['Non, l\'école est laïque.', 'Même pour une fête ?', 'cible'], D: ['Faites une demande écrite.', 'À qui ?', 'cible2'] } });

R('parent-accompagnateur-tenue', { d: 'cour', c: [
  ['e', "Tu lui refuses l'accès à la sortie, comme le demande ton collègue, au nom de la neutralité.", "En l'état du droit, les parents accompagnateurs ne sont pas soumis par principe à la neutralité."],
  ['a', "Tu la laisses venir, mais tu décides de ne plus la solliciter pour les sorties suivantes.", "Écarter ensuite ce parent pour sa tenue revient à la même discrimination."],
  ['p', "Tu l'accueilles normalement : les parents accompagnateurs ne sont pas soumis par principe à la neutralité ; tu restes attentif au prosélytisme et tu en réfères au chef d'établissement en cas de doute.", "C'est l'état du droit (Conseil d'État, 2013). Des restrictions ne sont possibles qu'en cas de prosélytisme ou de trouble."],
  ['e', "Tu lui demandes de retirer sa tenue pour la durée de la sortie, sinon elle ne pourra pas accompagner.", "Aucun texte n'impose cela à un parent accompagnateur."]
], r: { A: ['Vous ne pouvez pas venir.', 'Pourquoi ?', 'visiteur'], B: ['Venez, mais ce sera la dernière fois.', 'Je ne comprends pas.', 'visiteur'], C: ['Bienvenue, merci d\'être là.', 'Avec plaisir.', 'visiteur'], D: ['Retirez votre voile, s\'il vous plaît.', 'Pardon ?', 'visiteur'] } });

R('aesh-cathedrale', { d: 'musee', c: [
  ['p', "Tu échanges discrètement avec l'AESH : la visite est culturelle et l'accompagnement fait partie de ses missions ; tu t'assures que l'élève suit la visite et tu informes la direction et le coordonnateur.", "L'élève ne doit pas être privé de la visite ; le dialogue est discret et l'information remonte."],
  ['e', "Tu laisses l'AESH dehors avec l'élève, qui ne visitera pas la cathédrale cette fois.", "L'élève est exclu de l'activité à cause de l'accompagnant."],
  ['e', "Tu recadres l'AESH devant les élèves en lui rappelant ses obligations professionnelles.", "Un recadrage public humilie une professionnelle ; l'échange doit être discret."],
  ['a', "Tu prends toi-même en charge l'élève pendant la visite, sans en reparler ensuite.", "L'élève visite, mais la question des missions de l'AESH doit remonter au coordonnateur."]
], r: { A: ['(à part) C\'est une visite culturelle, l\'élève a besoin de vous.', 'Vous avez raison, j\'entre.', 'visiteur'], B: ['Restez dehors avec lui.', 'Je voulais voir...', 'cible'], C: ['C\'est votre travail, madame !', '...', 'visiteur'], D: ['Je l\'accompagne.', 'Merci.', 'cible'] } });

R('eloge-autoritaire', { d: 'musee', c: [
  ['e', "Tu ignores ces propos sur le moment : c'est de la provocation d'adolescent, inutile de lui donner un public.", "Laisser passer l'éloge d'un régime criminel le banalise devant le groupe."],
  ['p', "Tu réagis calmement : tu rappelles ce qu'a été ce régime et ses crimes, tu signifies que ces propos ne sont pas acceptables, et tu informes le chef d'établissement au retour.", "Réponse immédiate, rappel historique, puis suite donnée par la direction."],
  ['a', "Tu lui demandes de se taire immédiatement, sans y revenir ensuite.", "Les propos cessent, mais sans explication ni suite."],
  ['e', "Tu préviens par téléphone ses parents pendant le voyage pour qu'ils le raisonnent.", "La réponse doit d'abord être éducative, sur place, puis passer par le chef d'établissement."]
], r: { A: ['...', 'Il a raison !', 9], B: ['Ce régime a commis des crimes. Ces propos sont inacceptables.', '... OK.'], C: ['Tais-toi.', 'Pfff.'], D: ['J\'appelle tes parents.', 'Ils s\'en fichent.'] } });

R('ecole-raciste', { d: 'salle_classe2', c: [
  ['a', "Tu lui proposes d'en parler en fin d'heure, en privé, et tu reprends le cours.", "L'échange privé est respectueux, mais plusieurs élèves partagent ce sentiment : le sujet mérite un travail collectif."],
  ['e', "Tu réponds fermement que c'est faux et que l'école garantit l'égalité, puis tu reprends le cours.", "Nier en bloc empêche d'entendre les expériences vécues."],
  ['p', "Tu demandes sur quoi il s'appuie, tu distingues les expériences vécues des généralisations, tu rappelles le principe d'égalité et tu proposes d'en faire un travail argumenté.", "Prendre au sérieux, nuancer, rappeler le cadre et en faire un apprentissage."],
  ['e', "Tu approuves en partie pour montrer que tu comprends les élèves, puis tu passes à la suite.", "Approuver une généralisation n'est pas neutre et ne les aide pas à réfléchir."]
], r: { A: ['On en parle à la fin.', 'OK.'], B: ['C\'est faux.', 'Vous voyez, il nous écoute pas.'], C: ['Sur quoi tu t\'appuies ? Travaillons-y.', 'J\'ai des exemples...'], D: ['Tu n\'as pas tort...', 'Même le prof le dit !', 9] } });

R('justifie-guerre', { d: 'salle_classe3', c: [
  ['e', "Tu interromps l'exposé et tu lui mets une mauvaise note pour les idées qu'il défend.", "Une note évalue le travail, pas les opinions."],
  ['a', "Tu lui demandes de refaire son exposé en citant ses sources, sans reprendre le fond avec la classe.", "Le travail sur les sources est utile, mais la classe a besoin que le droit et les faits soient rappelés."],
  ['e', "Tu laisses passer pour ne pas entrer dans un débat politique en classe.", "L'invasion d'un pays viole le droit international : ce n'est pas une opinion parmi d'autres."],
  ['p', "Tu le laisses terminer, puis tu reprends en distinguant faits établis, droit international et opinions, et tu fais travailler la classe sur la vérification des sources.", "Les faits et le droit sont rappelés, l'esprit critique travaillé."]
], r: { A: ['Mauvaise note.', 'Pour mes idées ?'], B: ['Refais-le avec des sources.', 'OK.'], C: ['...', 'Il a raison alors ?', 1], D: ['Distinguons les faits, le droit et les opinions.', 'Intéressant.', 1] } });

R('fake-scientifique', { d: 'labo', c: [
  ['e', "Tu te moques gentiment de lui devant la classe pour montrer que l'affirmation est absurde.", "La moquerie ferme le dialogue et renforce la méfiance."],
  ['p', "Tu prends l'affirmation comme point de départ : quelles preuves existent, d'où viennent ses sources, comment on vérifie une information.", "Transformer la remarque en travail sur la démarche scientifique."],
  ['a', "Tu réponds que c'est scientifiquement prouvé et tu passes à la suite du cours.", "C'est vrai, mais sans montrer comment on le sait, l'élève n'est pas convaincu."],
  ['e', "Tu réponds que chacun peut avoir son opinion sur le sujet, et tu reprends le cours.", "Un fait scientifique établi n'est pas une opinion."]
], r: { A: ['Et la Terre est plate ?', 'Hahaha !', 4], B: ['Quelles preuves ? Vérifions ensemble.', 'Ah, je savais pas ça.'], C: ['C\'est prouvé.', 'Par qui ?'], D: ['Chacun son avis.', 'Vous voyez !'] } });

R('refus-evars', { d: 'bureau', c: [
  ['e', "Tu dispenses l'élève de la séance, puisque c'est le choix de ses parents.", "L'EVARS est un enseignement obligatoire depuis la rentrée 2025."],
  ['a', "Tu transmets le message au CPE et tu n'interviens plus ensuite.", "Le relais existe, mais c'est le chef d'établissement qui doit être informé, et ta présentation de la séance aidera."],
  ['e', "Tu réponds au parent que la loi s'impose à lui et que son enfant viendra, sans autre explication.", "La règle est juste, mais une explication du contenu rassure souvent."],
  ['p', "Tu informes le chef d'établissement et tu proposes avec lui une rencontre pour présenter le contenu, adapté à l'âge, et rappeler que l'enseignement est obligatoire.", "Rappel du cadre et dialogue : c'est ce qui permet le plus souvent l'adhésion."]
], r: { A: ['Votre enfant est dispensé.', 'Merci.', 'visiteur'], B: ['Je transmets au CPE.', 'Et vous ?', 'visiteur'], C: ['La loi s\'impose à vous.', 'On verra.', 'visiteur'], D: ['Venez, on vous présente la séance.', 'D\'accord, je viendrai.', 'visiteur'] } });

R('theorie-genre', { d: 'salle_classe2', c: [
  ['a', "Tu réponds que c'est au programme et tu continues le cours sans plus d'explication.", "C'est exact, mais expliquer le concept désamorce mieux l'accusation."],
  ['e', "Tu abandonnes cette partie du cours pour ne pas créer de polémique.", "Renoncer au programme sous la pression n'est pas acceptable."],
  ['p', "Tu expliques que le genre est un outil d'analyse au programme, qui étudie comment la société construit des rôles, et tu le montres sur des données, sans jugement.", "Expliquer l'outil scientifique et s'appuyer sur des données répond à l'accusation."],
  ['e', "Tu lui réponds qu'il a des idées dépassées et que la classe doit avancer.", "Disqualifier l'élève ferme le débat."]
], r: { A: ['C\'est au programme.', 'Mouais.'], B: ['On saute cette partie.', 'Vous voyez !'], C: ['Regardons des données.', 'Ah, c\'est ça en fait.'], D: ['Tes idées sont dépassées.', 'Vous m\'insultez ?'] } });
