// Lot 6 : « Déontologie de l'enseignant » (sa propre conduite).
// Cadre vérifié en décembre 2026 : collège de déontologie de l'Éducation nationale (avis sur les cours particuliers, 2023),
// règles de cumul d'activités, droit de grève dans le second degré, droit d'alerte et de retrait.

CATEGORIES.push({ id: 'deontologie', nom: "Déontologie de l'enseignant" });

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const ORAL = "Question « valeurs de la République et déontologie » de l'épreuve d'entretien (concours à partir de 2026), cas créé";
  const V = { p: 'pertinent', a: 'acceptable', e: 'eviter' };
  const C = l => l.map((c, i) => ({ k: 'ABCD'[i], v: V[c[0]], t: c[1], fb: c[2] }));
  const REP = o => { const r = {}; Object.keys(o).forEach(k => { r[k] = { p: o[k][0], r: o[k][1] }; if (o[k][2] !== undefined) r[k].qui = o[k][2]; }); return r; };

  const lot = [
    {
      id: 'instagram-eleve', cat: 'deontologie', titre: 'Un élève te demande en ami sur Instagram',
      tags: ['tous niveaux'], source: ORAL,
      texte: "En fin de cours, un élève te dit en souriant : « Je vous ai demandé en ami sur Insta, vous acceptez ? » Ton compte est personnel.",
      choix: C([
        ['a', "Tu ignores la demande sans en parler, en espérant qu'il n'insiste pas.", "Tu ne franchis pas la limite, mais l'expliquer simplement évite les malentendus."],
        ['e', "Tu acceptes, à condition qu'il ne parle jamais du lycée sur ce compte.", "Une relation privée sur les réseaux sort du cadre professionnel, quelles que soient les règles fixées."],
        ['p', "Tu refuses gentiment en expliquant que tu ne mélanges pas vie privée et vie professionnelle, et tu rappelles la messagerie de l'ENT pour le travail.", "La distance est expliquée, et le canal professionnel est rappelé."],
        ['e', "Tu acceptes, puisque ton compte ne contient rien de compromettant.", "Le contenu ne change rien : la relation privée avec un élève est le problème."]
      ]),
      grille: {
        valeurs: 'Juste distance avec les élèves, exemplarité.',
        cadre: "Obligations de dignité et de réserve de l'agent public ; échanges avec les élèves par les outils de l'établissement (ENT).",
        immediat: 'Refus expliqué.', moyen: 'Paramétrer ses comptes personnels en privé.',
        acteurs: 'Chef d\'établissement en cas de difficulté.', prevention: 'Ne jamais communiquer avec les élèves hors des outils professionnels.'
      },
      scene: { decor: 'salle_classe3', type: 'interpellation', cible: 2, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Je vous ai demandé en ami sur Insta !', t: 800 }],
        repliques: REP({ A: ['...', 'Vous avez vu ma demande ?'], B: ['D\'accord, mais pas un mot du lycée.', 'Trop bien !'], C: ['Non, je sépare vie privée et lycée. Il y a l\'ENT.', 'Ah, d\'accord.'], D: ['Oui, pas de souci.', 'Je vais le dire aux autres !'] }) }
    },
    {
      id: 'cours-particuliers', cat: 'deontologie', titre: 'Un parent te propose des cours particuliers payés pour son enfant',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "La mère d'un élève de ta classe te propose de donner des cours particuliers payés à son fils, le samedi, pour l'aider à remonter ses notes dans ta matière.",
      choix: C([
        ['e', "Tu acceptes, puisque ces cours ont lieu le samedi, en dehors de ton temps de service.", "Le collège de déontologie recommande de ne pas donner de cours particuliers aux élèves dont on a la charge : risque de conflit d'intérêts, notamment sur les notes."],
        ['p', "Tu refuses poliment, car tu es son professeur et cela créerait un conflit d'intérêts, et tu proposes de voir avec l'équipe les aides possibles au lycée.", "Refus fondé sur le conflit d'intérêts, et orientation vers les dispositifs d'aide de l'établissement."],
        ['a', "Tu refuses et tu lui donnes les coordonnées d'un collègue de ta discipline qui donne des cours particuliers.", "Le refus est juste, mais faire la promotion d'une activité privée auprès des familles est déconseillé."],
        ['e', "Tu acceptes, en lui faisant un tarif réduit puisqu'il est déjà ton élève.", "Le tarif ne change rien au conflit d'intérêts."]
      ]),
      grille: {
        valeurs: 'Impartialité, égalité entre élèves.',
        cadre: "Avis du collège de déontologie de l'Éducation nationale du 4 avril 2023 sur les cours particuliers ; règles de cumul d'activités (autorisation préalable de l'administration pour une activité accessoire).",
        immediat: 'Refus expliqué.', moyen: 'Orienter vers les aides de l\'établissement (soutien, devoirs faits, tutorat).',
        acteurs: 'Professeur principal, équipe pédagogique.', prevention: 'Ne pas faire la promotion d\'une activité privée auprès des élèves et des familles.'
      },
      scene: { decor: 'bureau', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Vous pourriez lui donner des cours le samedi ? Je paie.', t: 700 }],
        repliques: REP({ A: ['D\'accord, le samedi.', 'Parfait !', 'visiteur'], B: ['Je suis son professeur, ce ne serait pas juste. Voyons les aides au lycée.', 'Je comprends.', 'visiteur'], C: ['Voyez plutôt mon collègue.', 'Ah, merci.', 'visiteur'], D: ['Je vous fais un prix.', 'Super !', 'visiteur'] }) }
    },
    {
      id: 'greve-question', cat: 'deontologie', titre: 'Des élèves te demandent pourquoi tu fais grève demain',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "La veille d'une journée de grève, des élèves te demandent : « Vous serez en grève demain ? Pourquoi ? Vous êtes contre la réforme ? »",
      choix: C([
        ['e', "Tu expliques en détail pourquoi tu es contre la réforme et tu les encourages à en parler à leurs parents.", "Tu fais campagne devant tes élèves : c'est un manquement à la neutralité."],
        ['a', "Tu refuses de répondre et tu reprends le cours sans rien expliquer.", "La neutralité est respectée, mais tu peux dire simplement ce qu'est le droit de grève."],
        ['e', "Tu leur annonces que tu seras en grève et qu'ils n'ont donc pas besoin de venir demain.", "Les élèves restent soumis à l'obligation d'assiduité : c'est l'établissement qui informe les familles de l'organisation."],
        ['p', "Tu expliques que la grève est un droit des personnels, sans donner ton opinion sur la réforme, et que l'établissement informera les familles de l'organisation.", "Le droit de grève s'explique sans prendre parti, et l'organisation relève de l'établissement."]
      ]),
      grille: {
        valeurs: 'Neutralité, droit de grève.',
        cadre: "Droit de grève reconnu aux fonctionnaires ; dans le second degré, pas de déclaration préalable individuelle d'intention de grève (contrairement au premier degré), mais la grève doit être couverte par un préavis déposé par un syndicat ; neutralité devant les élèves.",
        immediat: 'Réponse neutre et factuelle.', moyen: 'L\'établissement organise l\'accueil et informe les familles.',
        acteurs: 'Chef d\'établissement, vie scolaire.', prevention: 'Séparer clairement ses opinions de son rôle devant la classe.'
      },
      scene: { decor: 'salle_classe2', type: 'interpellation', cible: 8, groupe: [7, 9], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Vous êtes contre la réforme ?', t: 800 }],
        repliques: REP({ A: ['Cette réforme est mauvaise parce que...', 'Je vais le dire à mes parents.'], B: ['On reprend.', 'Il veut pas répondre !'], C: ['Je suis en grève, restez chez vous.', 'Trop bien !'], D: ['La grève est un droit. Le lycée informera vos parents.', 'Ah, OK.'] }) }
    },
    {
      id: 'droit-retrait', cat: 'deontologie', titre: 'De l\'eau coule sur une prise électrique de ta salle',
      tags: ['tous niveaux'], source: CREE,
      texte: "Pendant le cours, une fuite d'eau venue du plafond coule sur une prise électrique qui se met à grésiller. Les élèves s'inquiètent.",
      choix: C([
        ['p', "Tu fais sortir les élèves de la salle en restant avec eux, tu alertes immédiatement le chef d'établissement, et le danger est inscrit au registre de signalement d'un danger grave et imminent.", "Tu te retires du danger avec les élèves sans les laisser sans surveillance ; l'alerte et le registre déclenchent l'intervention."],
        ['e', "Tu quittes la salle pour aller toi-même couper le courant au tableau électrique.", "Tu laisses les élèves sans surveillance près du danger."],
        ['a', "Tu éloignes les élèves de la prise et tu poursuis le cours, en signalant la fuite en fin d'heure.", "Tu limites le risque, mais une prise qui grésille sous l'eau est un danger grave : on sort et on alerte tout de suite."],
        ['e', "Tu exerces ton droit de retrait et tu rentres chez toi, en laissant la vie scolaire gérer la classe.", "Le droit de retrait ne doit pas créer de nouveau danger pour autrui, comme des élèves sans surveillance."]
      ]),
      grille: {
        valeurs: 'Sécurité des élèves et des personnels.',
        cadre: "Droit d'alerte et de retrait des agents publics en cas de danger grave et imminent ; le retrait ne doit pas créer pour autrui une nouvelle situation de danger ; registre de signalement d'un danger grave et imminent.",
        immediat: 'Sortir avec les élèves, alerter.', moyen: 'Inscription au registre, intervention technique, changement de salle.',
        acteurs: 'Chef d\'établissement, assistant de prévention, collectivité (bâtiments).', prevention: 'Signaler les anomalies dès qu\'on les repère.'
      },
      scene: { decor: 'salle_classe2', type: 'interpellation', cible: 5, groupe: [4, 11], ambiance: 'agitation', travail: false,
        intro: [{ qui: 'cible', txt: 'Monsieur, la prise fait des étincelles !', t: 700 }],
        repliques: REP({ A: ['Tout le monde dehors avec moi. J\'appelle le proviseur.', 'On vous suit.'], B: ['Restez là, je coupe le courant.', 'Vous partez ?'], C: ['Écartez-vous, on continue.', 'Ça grésille encore...'], D: ['J\'exerce mon droit de retrait.', 'Et nous ?'] }) }
    },
    {
      id: 'reseaux-opinion', cat: 'deontologie', titre: 'Tes publications publiques circulent chez les élèves',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un collègue te prévient que des élèves partagent une de tes publications publiques, dans laquelle tu critiques nommément et de façon virulente le proviseur de ton lycée.",
      choix: C([
        ['e', "Tu laisses la publication en ligne : tu l'as écrite en dehors du service, au nom de ta liberté d'expression.", "La liberté d'expression de l'agent public est limitée par l'obligation de réserve, encore plus quand des élèves peuvent lire."],
        ['a', "Tu retires la publication, sans en parler à personne.", "Le retrait est le bon réflexe, mais un échange avec la direction peut apaiser la situation."],
        ['p', "Tu retires la publication, tu passes ton compte en privé, et tu proposes un échange au chef d'établissement sur le désaccord, par les voies professionnelles.", "Réserve respectée, et le désaccord est porté là où il peut être traité."],
        ['e', "Tu publies un nouveau message pour expliquer ton point de vue aux élèves qui l'ont partagé.", "Tu prolonges le conflit devant les élèves."]
      ]),
      grille: {
        valeurs: 'Réserve, loyauté, exemplarité.',
        cadre: "Obligation de réserve et de discrétion professionnelle des fonctionnaires ; liberté d'expression encadrée.",
        immediat: 'Retrait.', moyen: 'Échange avec la direction ; représentants du personnel pour porter un désaccord.',
        acteurs: 'Chef d\'établissement, représentants du personnel.', prevention: 'Comptes personnels en privé, pas d\'élèves parmi ses contacts.'
      },
      scene: { decor: 'salle_profs', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Les élèves partagent ton post sur le proviseur...', t: 700 }],
        repliques: REP({ A: ['C\'est ma liberté d\'expression.', 'Pas devant les élèves...', 'visiteur'], B: ['Je l\'enlève.', 'D\'accord.', 'visiteur'], C: ['Je l\'enlève et j\'en parle au proviseur.', 'C\'est plus sage.', 'visiteur'], D: ['Je vais leur répondre.', 'Ça va empirer.', 'visiteur'] }) }
    },
    {
      id: 'photos-sortie', cat: 'deontologie', titre: 'Publier les photos de la sortie scolaire',
      tags: ['tous niveaux', 'sortie scolaire'], source: CREE,
      texte: "Après une belle sortie au musée, les élèves te demandent : « Vous allez poster les photos ? » Tu as pris de nombreuses photos de la classe avec ton téléphone.",
      choix: C([
        ['a', "Tu les publies sur le site de l'établissement, en floutant les visages pour plus de sécurité.", "Le canal est bon, mais il faut d'abord vérifier les autorisations de droit à l'image."],
        ['p', "Tu vérifies les autorisations de droit à l'image des familles, puis tu proposes les photos au site ou à l'ENT de l'établissement, sans rien publier sur tes comptes personnels.", "Autorisations vérifiées et canaux de l'établissement."],
        ['e', "Tu les publies sur ton compte Instagram personnel, en privé, pour que les élèves puissent les voir.", "Un compte personnel n'est pas un outil professionnel, et les autorisations ne sont pas vérifiées."],
        ['e', "Tu les envoies aux élèves sur leurs téléphones pour qu'ils les partagent entre eux.", "Les photos échappent à tout contrôle, sans autorisation."]
      ]),
      grille: {
        valeurs: 'Respect de la vie privée, protection des mineurs.',
        cadre: "Droit à l'image : autorisation des responsables légaux pour les mineurs ; protection des données personnelles ; publication par les outils de l'établissement.",
        immediat: 'Vérifier les autorisations.', moyen: 'Publication par le site ou l\'ENT.',
        acteurs: 'Chef d\'établissement, référent numérique.', prevention: 'Recueillir les autorisations en début d\'année.'
      },
      scene: { decor: 'musee', type: 'interpellation', cible: 3, groupe: [2, 4], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'Vous allez poster les photos ?', t: 800 }],
        repliques: REP({ A: ['Sur le site, avec les visages floutés.', 'OK.'], B: ['Je vérifie les autorisations, puis le site du lycée.', 'D\'accord.'], C: ['Sur mon Insta, en privé.', 'Je vous suis alors !'], D: ['Je vous les envoie.', 'Je les mets en story !'] }) }
    },
    {
      id: 'collegue-humiliant', cat: 'deontologie', titre: 'Un collègue humilie régulièrement ses élèves',
      tags: ['tous niveaux'], source: CREE,
      texte: "En salle des professeurs, un collègue raconte en riant qu'il appelle sa classe « les débiles » et qu'il lit les plus mauvaises notes à voix haute. Plusieurs élèves s'en sont plaints auprès de toi.",
      choix: C([
        ['e', "Tu ris avec les autres pour ne pas créer de tension dans l'équipe.", "Tu cautionnes des propos humiliants envers des élèves."],
        ['p', "Tu lui dis en privé que ces pratiques posent problème ; si elles continuent ou si les élèves sont en souffrance, tu en informes le chef d'établissement.", "D'abord le dialogue entre collègues, puis la direction : la protection des élèves passe avant la solidarité."],
        ['e', "Tu conseilles aux élèves qui se plaignent d'en parler à leurs parents pour qu'ils écrivent au proviseur.", "Tu reportes ta responsabilité sur les élèves et les familles."],
        ['a', "Tu en informes directement le chef d'établissement, sans en parler au collègue.", "C'est possible et parfois nécessaire, mais un échange direct permet souvent de régler les choses."]
      ]),
      grille: {
        valeurs: 'Respect des élèves, dignité, responsabilité collective.',
        cadre: "Obligation de dignité des agents publics ; mission de protection des élèves ; référentiel des compétences (agir en éducateur responsable).",
        immediat: 'Échange privé avec le collègue.', moyen: 'Information du chef d\'établissement si les pratiques persistent.',
        acteurs: 'Collègue, chef d\'établissement.', prevention: 'Partager en équipe des pratiques bienveillantes d\'évaluation.'
      },
      scene: { decor: 'salle_profs', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Mes débiles ont encore tout raté, hahaha !', t: 700 }],
        repliques: REP({ A: ['Hahaha !', 'Toi aussi tu les connais !', 'visiteur'], B: ['(plus tard, à part) Ces mots me gênent, tu sais.', 'Bon... j\'y vais peut-être fort.', 'visiteur'], C: ['...', 'Hahaha !', 'visiteur'], D: ['...', 'Hahaha !', 'visiteur'] }) }
    },
    {
      id: 'cumul-activite', cat: 'deontologie', titre: 'Tu veux exercer une activité payée en plus de ton poste',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu es professeur à temps complet. Tu voudrais faire, quelques week-ends par an, des reportages photo de mariage payés, en te déclarant micro-entrepreneur.",
      choix: C([
        ['e', "Tu commences sans rien demander, puisque cela se passe uniquement le week-end.", "Une activité accessoire rémunérée demande une autorisation préalable, même hors temps de service."],
        ['a', "Tu en parles oralement à ton chef d'établissement, qui te dit que cela ne pose pas de problème.", "L'accord oral ne suffit pas : il faut une demande écrite d'autorisation de cumul."],
        ['e', "Tu renonces : un fonctionnaire ne peut jamais exercer d'activité rémunérée à côté.", "Certaines activités accessoires sont possibles, avec autorisation."],
        ['p', "Tu fais, avant de commencer, une demande écrite d'autorisation de cumul d'activités auprès de ton administration, par la voie hiérarchique.", "C'est la règle pour une activité accessoire : l'autorisation est préalable et peut être assortie de réserves."]
      ]),
      grille: {
        valeurs: 'Exclusivité du service, transparence.',
        cadre: "Principe d'exclusivité des agents publics ; activités accessoires possibles sur autorisation préalable (y compris sous statut de micro-entrepreneur) ; autorisation à renouveler en cas de changement.",
        immediat: 'Demande écrite avant de commencer.', moyen: 'Respect des réserves éventuelles (pas de promotion auprès des élèves et des familles).',
        acteurs: 'Chef d\'établissement (voie hiérarchique), rectorat.', prevention: 'Se renseigner sur les règles de cumul de son académie.'
      },
      scene: { decor: 'salle_profs', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Tu vas faire des photos de mariage ? Tu as fait les démarches ?', t: 700 }],
        repliques: REP({ A: ['C\'est le week-end, ça ne compte pas.', 'Je n\'en suis pas sûr...', 'visiteur'], B: ['Le proviseur m\'a dit oui.', 'À l\'oral seulement ?', 'visiteur'], C: ['J\'abandonne, c\'est interdit.', 'Pas forcément, renseigne-toi.', 'visiteur'], D: ['Je fais une demande de cumul avant.', 'C\'est ça.', 'visiteur'] }) }
    },
    {
      id: 'messages-eleve-majeur', cat: 'deontologie', titre: 'Une élève majeure t\'envoie des messages personnels',
      tags: ['lycée'], source: CREE,
      texte: "Une élève de terminale, majeure, t'envoie sur la messagerie de l'ENT des messages de plus en plus personnels, avec des compliments sur ton physique.",
      choix: C([
        ['a', "Tu ne réponds plus à aucun de ses messages, sans rien dire à personne.", "Tu poses une limite, mais sans l'expliquer ni en informer la direction."],
        ['e', "Tu lui réponds sur un ton léger pour ne pas la vexer, en restant poli.", "Un ton léger entretient l'ambiguïté."],
        ['p', "Tu réponds brièvement et sur un ton strictement professionnel pour poser la limite, et tu en informes le chef d'établissement pour te protéger.", "Limite claire, trace écrite et information de la direction protègent l'élève et toi."],
        ['e', "Tu lui proposes d'en parler seul à seul après les cours pour clarifier les choses.", "Un tête-à-tête renforce l'ambiguïté et t'expose."]
      ]),
      grille: {
        valeurs: 'Juste distance, protection de l\'élève et de l\'enseignant.',
        cadre: "Obligation de dignité ; relation pédagogique, quel que soit l'âge de l'élève ; information de la hiérarchie.",
        immediat: 'Réponse professionnelle et brève.', moyen: 'Information du chef d\'établissement, éventuellement du CPE.',
        acteurs: 'Chef d\'établissement, CPE.', prevention: 'Échanges uniquement professionnels, jamais en tête-à-tête fermé.'
      },
      scene: { decor: 'salle_classe3', type: 'interpellation', cible: 1, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Vous avez lu mon message ?', t: 800 }],
        repliques: REP({ A: ['...', 'Pourquoi vous répondez plus ?'], B: ['(sourire) Merci...', 'Alors on peut se voir ?'], C: ['Nos échanges restent professionnels.', 'D\'accord... pardon.'], D: ['On en parle seuls après les cours.', 'Avec plaisir !'] }) }
    },
    {
      id: 'absence-maladie', cat: 'deontologie', titre: 'Tu te réveilles malade un jour de cours',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu te réveilles avec une forte fièvre. Tu as cours à 8 heures avec deux classes, dont une évaluation prévue.",
      choix: C([
        ['e', "Tu viens quand même faire passer l'évaluation, pour ne pas décaler le programme.", "Venir malade n'est bon ni pour toi ni pour les élèves."],
        ['e', "Tu préviens les élèves sur l'ENT que le cours n'aura pas lieu, et tu verras l'établissement demain.", "C'est l'établissement qui doit être prévenu en premier : il organise l'accueil des élèves."],
        ['p', "Tu préviens l'établissement le plus tôt possible (secrétariat ou vie scolaire), tu consultes un médecin et tu transmets l'arrêt de travail dans les délais.", "Prévenir tôt permet d'organiser l'accueil des élèves ; l'arrêt se transmet rapidement, en général sous 48 heures."],
        ['a', "Tu préviens l'établissement en fin de matinée, une fois chez le médecin.", "Le circuit est bon, mais trop tard : les élèves sont déjà arrivés."]
      ]),
      grille: {
        valeurs: 'Continuité du service, responsabilité.',
        cadre: "Obligation de prévenir l'établissement d'une absence et de transmettre l'arrêt de travail dans les délais (en général 48 heures) ; organisation de l'accueil des élèves par l'établissement.",
        immediat: 'Prévenir l\'établissement dès que possible.', moyen: 'Arrêt de travail transmis, évaluation reportée.',
        acteurs: 'Secrétariat, vie scolaire, chef d\'établissement.', prevention: 'Avoir les numéros utiles et laisser des ressources sur l\'ENT.'
      },
      scene: { decor: 'bureau', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: '(au téléphone) Lycée, bonjour ?', t: 700 }],
        repliques: REP({ A: ['(fiévreux) Je viens quand même...', 'Vous avez une voix terrible !', 'visiteur'], B: ['(message ENT) Pas cours ce matin.', 'Les élèves attendent devant la salle...', 'visiteur'], C: ['Je suis malade, je ne pourrai pas venir.', 'Merci de prévenir, on s\'organise.', 'visiteur'], D: ['(à 11 h) Je ne viendrai pas.', 'Les élèves vous ont attendu...', 'visiteur'] }) }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
