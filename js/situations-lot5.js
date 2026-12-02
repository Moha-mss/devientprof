// Lot 5 : « Inclusion » et « Parents et partenaires ».
// Cadre réglementaire vérifié dans docs/veille-reglementaire.md (décembre 2026).

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const BAC3 = "devenirenseignant.gouv.fr : exemples de questions pour l'épreuve d'entretien (concours à bac + 3)";
  const CPE25 = 'Rapport du jury du concours de CPE, session 2025';
  const NICE25 = 'Rapport du jury CRPE, académie de Nice, session 2025 (situation adaptée au second degré)';
  const LOI2005 = "loi du 11 février 2005 pour l'égalité des droits et des chances des personnes handicapées";
  const PLANS = 'plans d\'accompagnement : PAP (troubles des apprentissages), PPS (handicap reconnu par la MDPH), PAI (santé), PPRE (difficultés scolaires)';
  const COORD = "accompagnement organisé par un coordonnateur (PIAL ou PAS selon les territoires, réforme en cours)";
  const PROTF = "protection fonctionnelle des personnels victimes de menaces ou de violences, que l'administration peut accorder sans attendre une demande quand les faits sont établis (plan pour la tranquillité scolaire, décembre 2024)";
  const PFMP = "convention de stage et annexe pédagogique ; PFMP gratifiées ; bureau des entreprises dans chaque lycée professionnel";

  const lot = [

    // =============== INCLUSION ===============
    {
      id: 'adapter-evaluation-pap', cat: 'inclusion', titre: 'Adapter une évaluation pour un élève qui a un PAP',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève dyslexique bénéficie d'un PAP qui prévoit notamment des consignes lues, une police agrandie et un nombre d'exercices réduit. Tu prépares l'évaluation de fin de chapitre.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prépares une version adaptée selon le PAP (mise en forme, consignes lues, exercices allégés) en évaluant les mêmes compétences que pour la classe, et tu la remets discrètement à l'élève.",
          fb: "Le PAP s'applique dans toutes les matières. Adapter la forme sans changer les compétences évaluées garantit l'équité, et la discrétion évite la stigmatisation." },
        { k: 'B', v: 'eviter', t: 'Tu donnes la même évaluation à tous : adapter serait injuste pour les autres.',
          fb: "L'équité, ce n'est pas donner la même chose à tous, mais permettre à chacun de montrer ce qu'il sait. Le PAP s'impose à l'équipe." },
        { k: 'C', v: 'acceptable', t: 'Tu lui accordes simplement plus de temps.',
          fb: "C'est une aide, mais elle ne correspond pas aux adaptations prévues par son PAP." },
        { k: 'D', v: 'eviter', t: 'Tu annonces devant la classe que lui aura un sujet plus facile.',
          fb: "Tu le stigmatises et tu présentes l'adaptation comme un avantage, ce qu'elle n'est pas." }
      ],
      grille: {
        valeurs: 'Équité, inclusion, droit à la compensation.',
        cadre: PLANS + ' ; le PAP est mis en place par le chef d\'établissement après avis du médecin scolaire, et s\'applique dans toutes les disciplines.',
        immediat: 'Évaluation adaptée selon le PAP.',
        moyen: 'Bilan des adaptations avec l\'équipe et la famille.',
        acteurs: 'Professeur principal, médecin scolaire, équipe pédagogique, famille.',
        prevention: 'Lire les plans d\'accompagnement de ses élèves en début d\'année.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 6, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Il y aura mon contrôle adapté ?', t: 900 }],
        repliques: {
          A: { p: 'Oui, comme prévu dans ton PAP. Voici ta version.', r: 'Merci, ça m\'aide vraiment.' },
          B: { p: 'Même sujet pour tout le monde.', r: 'Je vais jamais finir...' },
          C: { p: 'Tu auras plus de temps.', r: 'Mais j\'arrive pas à lire les consignes...' },
          D: { p: 'Toi, tu auras le sujet facile.', r: '...', qui: 'cible' }
        }
      }
    },

    {
      id: 'premiere-seance-aesh', cat: 'inclusion', titre: 'Première séance avec une AESH dans ta classe',
      tags: ['tous niveaux'], source: CREE,
      texte: "Une AESH arrive dans ta classe pour accompagner un élève en situation de handicap. Vous ne vous êtes jamais rencontrés. Elle te demande : « Qu'est-ce que vous attendez de moi ? »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends quelques minutes pour échanger avec elle : ce que prévoit le PPS de l'élève, ses besoins, ce qu'elle fait (aide à l'accès aux apprentissages, à l'autonomie) et ce qui reste ton rôle (l'enseignement et l'évaluation). Vous convenez d'un moment régulier pour faire le point.",
          fb: "L'AESH n'est ni une enseignante ni une surveillante : elle facilite l'accès de l'élève aux apprentissages que tu conçois. Clarifier les rôles dès le départ évite les malentendus." },
        { k: 'B', v: 'eviter', t: 'Tu lui confies l\'élève : c\'est elle qui s\'en occupe désormais.',
          fb: "L'élève reste ton élève : tu es responsable de ses apprentissages." },
        { k: 'C', v: 'eviter', t: 'Tu lui demandes de surveiller aussi les élèves bavards.',
          fb: "Ce n'est pas sa mission : elle est affectée à l'accompagnement d'un élève." },
        { k: 'D', v: 'acceptable', t: 'Tu lui dis de faire comme elle a l\'habitude.',
          fb: "Elle a peut-être de l'expérience, mais sans échange sur l'élève et la séance, vous ne travaillerez pas ensemble." }
      ],
      grille: {
        valeurs: 'Inclusion, coopération, clarté des rôles.',
        cadre: LOI2005 + ' ; projet personnalisé de scolarisation (PPS) ; missions de l\'AESH ; ' + COORD + '.',
        immediat: 'Échange sur le PPS et les rôles.',
        moyen: 'Points réguliers, participation aux équipes de suivi de la scolarisation.',
        acteurs: 'AESH, enseignant référent, coordonnateur, professeur principal, famille.',
        prevention: 'Transmettre à l\'AESH les supports de cours à l\'avance.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 9, ambiance: 'calme', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'visiteur', txt: 'Qu\'est-ce que vous attendez de moi ?', t: 700 }],
        repliques: {
          A: { p: 'Prenons cinq minutes : son PPS, ses besoins, et nos rôles.', r: 'Parfait, merci.', qui: 'visiteur' },
          B: { p: 'Vous vous occupez de lui, je m\'occupe des autres.', r: 'Mais c\'est votre élève aussi...', qui: 'visiteur' },
          C: { p: 'Surveillez aussi les bavards au fond.', r: 'Ce n\'est pas mon rôle.', qui: 'visiteur' },
          D: { p: 'Faites comme d\'habitude.', r: 'D\'accord...', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'dys-copie-tableau', cat: 'inclusion', titre: 'Un élève dys n\'arrive pas à copier le tableau',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève dyspraxique n'arrive jamais à copier le cours écrit au tableau : il est toujours en retard, ses notes sont incomplètes et illisibles.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lui fournis le cours sous forme imprimée ou numérique (ENT), tu limites la copie à l'essentiel, et tu vérifies avec le professeur principal qu'un PAP est en place ou à mettre en place.",
          fb: "Pour un élève dyspraxique, la copie mobilise toute son énergie au détriment de la compréhension. Fournir le support est une compensation simple et efficace." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis de s\'appliquer davantage.',
          fb: "Ce n'est pas une question d'effort : c'est un trouble qui demande une compensation." },
        { k: 'C', v: 'acceptable', t: 'Tu lui permets de photographier le tableau avec son téléphone.',
          fb: "La solution peut être prévue dans son PAP, mais elle doit être encadrée (le téléphone est interdit par principe) et ne remplace pas un support adapté." },
        { k: 'D', v: 'eviter', t: 'Tu demandes à un camarade de copier pour lui chaque jour.',
          fb: "Cela fait reposer la compensation sur un autre élève, de façon durable et fragile." }
      ],
      grille: {
        valeurs: 'Inclusion, égalité des chances.',
        cadre: PLANS + " ; interdiction de principe du téléphone, avec usages pédagogiques encadrés par le règlement intérieur.",
        immediat: 'Fournir le support.',
        moyen: 'PAP, outils numériques adaptés.',
        acteurs: 'Professeur principal, médecin scolaire, famille.',
        prevention: 'Mettre les cours sur l\'ENT pour tous.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 10, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Attendez, j\'ai pas fini de copier...', t: 900 }],
        repliques: {
          A: { p: 'Tu auras le cours imprimé. Écoute plutôt.', r: 'Merci, je comprends mieux.' },
          B: { p: 'Applique-toi un peu plus.', r: 'J\'y arrive pas...' },
          C: { p: 'Prends une photo du tableau.', r: 'D\'accord.' },
          D: { p: 'Lucas copiera pour toi.', r: 'Encore moi ?', qui: 11 }
        }
      }
    },

    {
      id: 'refus-aesh-origine', cat: 'inclusion', titre: 'Une élève refuse son AESH, d\'origine étrangère',
      tags: ['collège', 'ULIS'], source: CPE25,
      texte: "Une élève de 5e, bénéficiant d'une notification MDPH, refuse d'être accompagnée par son AESH, d'origine étrangère, en poste depuis deux ans. Elle tient des propos méprisants sur ses origines.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu recadres les propos, qui sont discriminatoires, tu soutiens l'AESH, et tu informes le CPE et le coordonnateur ; l'équipe échange avec l'élève et sa famille pour comprendre le refus, sans céder sur la dimension discriminatoire.",
          fb: "Le refus peut avoir plusieurs causes, mais le motif lié aux origines ne peut pas être accepté. L'AESH, agent de l'établissement, doit être soutenue." },
        { k: 'B', v: 'eviter', t: 'Tu demandes qu\'on change d\'AESH pour éviter le conflit.',
          fb: "Céder valide la discrimination et désavoue une professionnelle." },
        { k: 'C', v: 'eviter', t: 'Tu ignores les propos, c\'est une enfant.',
          fb: "Laisser passer des propos racistes ne protège ni l'AESH ni l'élève, qui a besoin d'un cadre." },
        { k: 'D', v: 'acceptable', t: 'Tu recadres l\'élève, sans en parler à l\'équipe.',
          fb: "La réaction est juste, mais le refus de l'accompagnement doit être traité en équipe et avec la famille." }
      ],
      grille: {
        valeurs: 'Non-discrimination, respect des personnels, inclusion.',
        cadre: "Vademecum « Agir contre le racisme et l'antisémitisme » (mis à jour en 2026) ; " + LOI2005 + ' ; ' + COORD + '.',
        immediat: 'Recadrage, soutien de l\'AESH.',
        moyen: 'Échange en équipe et avec la famille, suite éducative.',
        acteurs: 'CPE, coordonnateur, enseignant référent, chef d\'établissement, famille.',
        prevention: 'Actions contre le racisme, valorisation du rôle des AESH.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 4, ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Je veux pas d\'elle, elle est même pas d\'ici.', t: 800 }],
        repliques: {
          A: { p: 'Ces propos sont inacceptables. Madame reste avec toi, on en parle avec le CPE.', r: '... d\'accord.' },
          B: { p: 'On va vous trouver quelqu\'un d\'autre.', r: 'Après deux ans...', qui: 'visiteur' },
          C: { p: '...', r: '...', qui: 'visiteur' },
          D: { p: 'On ne parle pas comme ça.', r: 'Pfff.' }
        }
      }
    },

    {
      id: 'refus-camarade-handicap', cat: 'inclusion', titre: 'Un élève refuse de travailler avec un camarade handicapé',
      tags: ['collège', 'lycée'], source: BAC3,
      texte: "En constituant les groupes, un élève refuse de travailler avec un camarade en fauteuil : « Il va nous ralentir. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu maintiens le groupe, tu signifies que ce rejet est discriminatoire, et tu organises le travail pour que chacun ait un rôle utile, en valorisant ce que le camarade apporte ; tu reprends le propos en fin d'heure.",
          fb: "Maintenir le groupe et donner un vrai rôle à chacun montre par l'expérience que le préjugé est faux." },
        { k: 'B', v: 'eviter', t: 'Tu changes les groupes.',
          fb: "Tu valides l'exclusion de l'élève en situation de handicap." },
        { k: 'C', v: 'acceptable', t: 'Tu maintiens le groupe sans rien dire.',
          fb: "Tu ne cèdes pas, mais le propos blessant reste sans réponse." },
        { k: 'D', v: 'eviter', t: 'Tu mets l\'élève en fauteuil avec l\'AESH, à part.',
          fb: "C'est l'inverse de l'inclusion : il est mis à l'écart du groupe classe." }
      ],
      grille: {
        valeurs: 'Inclusion, égalité, respect.',
        cadre: LOI2005 + " ; mission de l'école de lutter contre les discriminations.",
        immediat: 'Maintenir le groupe, recadrer.',
        moyen: 'Échange, sensibilisation de la classe.',
        acteurs: 'Professeur principal, CPE, enseignant référent.',
        prevention: 'Activités coopératives où chacun a un rôle défini.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 2, cible2: 3, groupe: [1], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Pas avec lui, il va nous ralentir.', t: 900 }],
        repliques: {
          A: { p: 'Le groupe reste. Et chacun aura un rôle important.', r: 'Bon... OK.' },
          B: { p: 'Bon, je change les groupes.', r: '...', qui: 'cible2' },
          C: { p: 'Les groupes restent.', r: 'Pfff.' },
          D: { p: 'Tu travailleras avec ton AESH.', r: 'Encore tout seul...', qui: 'cible2' }
        }
      }
    },

    {
      id: 'tsa-changement-edt', cat: 'inclusion', titre: 'Un élève autiste déstabilisé par un changement d\'emploi du temps',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "Un élève avec un trouble du spectre de l'autisme arrive très agité : la salle a changé au dernier moment et le cours a été déplacé. Il se bouche les oreilles et refuse d'entrer.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu restes calme, tu lui expliques simplement et visuellement ce qui change, tu lui laisses un temps pour se poser dans un endroit calme avec son AESH ou un adulte, et tu signales à l'équipe qu'il faut le prévenir à l'avance des changements.",
          fb: "Pour un élève avec TSA, l'imprévu peut être très déstabilisant. Expliquer, laisser du temps et anticiper les prochains changements est la clé." },
        { k: 'B', v: 'eviter', t: 'Tu insistes pour qu\'il entre tout de suite comme les autres.',
          fb: "La pression aggrave la surcharge et peut déclencher une crise." },
        { k: 'C', v: 'eviter', t: 'Tu le punis pour son refus.',
          fb: "Ce comportement est lié à son trouble, pas à de la mauvaise volonté." },
        { k: 'D', v: 'acceptable', t: 'Tu le laisses dans le couloir le temps qu\'il se calme.',
          fb: "Le temps de calme est utile, mais il ne doit pas rester seul et sans explication." }
      ],
      grille: {
        valeurs: 'Inclusion, bien-être, compréhension des troubles.',
        cadre: LOI2005 + ' ; PPS de l\'élève.',
        immediat: 'Explication, temps de calme accompagné.',
        moyen: 'Prévenir l\'élève des changements, supports visuels, lien avec l\'enseignant référent.',
        acteurs: 'AESH, enseignant référent, CPE, famille.',
        prevention: 'Emploi du temps visuel, information anticipée des changements.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 11, colere: true, groupe: [], ambiance: 'bavardage', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'C\'est pas la bonne salle ! C\'est pas l\'heure !', t: 900 }],
        repliques: {
          A: { p: 'Regarde : aujourd\'hui, cours ici. Prends le temps qu\'il faut.', r: 'D\'accord... je m\'assois.' },
          B: { p: 'Entre, comme tout le monde.', r: 'Non ! Non !' },
          C: { p: 'Tu auras une punition.', r: '...' },
          D: { p: 'Reste dans le couloir pour te calmer.', r: '...' }
        }
      }
    },

    {
      id: 'eleve-malentendant', cat: 'inclusion', titre: 'Un élève malentendant : la classe ne joue pas le jeu',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève malentendant suit ton cours avec un appareil. Les élèves parlent en même temps, se tournent dos à lui et rient quand il fait répéter.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu installes des règles de prise de parole pour toute la classe (un seul à la fois, face à lui), tu le places de façon à voir les visages, tu reformules les questions des élèves et tu recadres les moqueries.",
          fb: "Les adaptations profitent à toute la classe : une parole à la fois, c'est aussi un meilleur climat pour tous. Les moqueries ne sont pas acceptables." },
        { k: 'B', v: 'eviter', t: 'Tu lui proposes de demander à un voisin s\'il n\'a pas entendu.',
          fb: "Cela le rend dépendant de ses voisins et ne règle pas les conditions d'écoute." },
        { k: 'C', v: 'acceptable', t: 'Tu parles plus fort.',
          fb: "Parler plus fort ne suffit pas : le bruit ambiant et les visages invisibles restent le vrai problème." },
        { k: 'D', v: 'eviter', t: 'Tu ignores : il a un appareil.',
          fb: "L'appareil n'enlève pas toutes les difficultés, surtout dans le bruit." }
      ],
      grille: {
        valeurs: 'Inclusion, respect.',
        cadre: LOI2005 + ' ; PPS ou PAP selon la situation.',
        immediat: 'Règles de parole, placement, recadrage.',
        moyen: 'Lien avec l\'enseignant référent, matériel adapté.',
        acteurs: 'Enseignant référent, professeur principal, famille.',
        prevention: 'Sensibiliser la classe au handicap auditif.'
      },
      scene: {
        decor: 'salle_classe', type: 'confusion', cible: 0, groupe: [0], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: 'Pardon, tu peux répéter ?', t: 900 }, { qui: 1, txt: 'Hihi, encore !', t: 2200 }],
        repliques: {
          A: { p: 'Nouvelle règle : un seul parle à la fois, et face à tout le monde.', r: 'Merci, j\'entends mieux.' },
          B: { p: 'Demande à ton voisin.', r: 'Il veut pas...' },
          C: { p: '(plus fort) JE DISAIS...', r: 'C\'est toujours le bazar...' },
          D: { p: '...', r: '...' }
        }
      }
    },

    {
      id: 'sortie-inaccessible', cat: 'inclusion', titre: 'La sortie prévue n\'est pas accessible en fauteuil',
      tags: ['tous niveaux', 'sortie scolaire'], source: CREE,
      texte: "Tu organises une sortie pédagogique. En préparant, tu découvres que le lieu n'est pas accessible à un élève de ta classe qui se déplace en fauteuil.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu cherches un lieu ou un parcours accessible, ou des aménagements avec le site, en lien avec l'enseignant référent et la famille, pour que toute la classe participe ensemble.",
          fb: "Une sortie doit être pensée pour toute la classe. Adapter le projet est la réponse inclusive." },
        { k: 'B', v: 'eviter', t: 'Tu maintiens la sortie et l\'élève restera au lycée ce jour-là.',
          fb: "Exclure un élève d'une activité en raison de son handicap est une discrimination." },
        { k: 'C', v: 'eviter', t: 'Tu annules la sortie en expliquant à la classe que c\'est à cause de lui.',
          fb: "Tu le désignes comme responsable, ce qui l'expose au rejet." },
        { k: 'D', v: 'acceptable', t: 'Tu prévois pour lui une activité de remplacement le même jour.',
          fb: "L'intention est d'éviter qu'il soit laissé de côté, mais il reste séparé de sa classe." }
      ],
      grille: {
        valeurs: 'Inclusion, égalité d\'accès.',
        cadre: LOI2005 + ' (accessibilité, non-discrimination).',
        immediat: 'Chercher une solution accessible.',
        moyen: 'Échange avec l\'enseignant référent, la famille, le site.',
        acteurs: 'Enseignant référent, AESH, chef d\'établissement, famille.',
        prevention: 'Vérifier l\'accessibilité dès la conception d\'une sortie.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 5, groupe: [], ambiance: 'calme', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'Je pourrai venir à la sortie, moi ?', t: 900 }],
        repliques: {
          A: { p: 'Bien sûr. Je cherche un parcours accessible pour toute la classe.', r: 'Super, merci !' },
          B: { p: 'Toi, tu resteras au lycée.', r: '...' },
          C: { p: 'On annule, à cause de l\'accès.', r: 'C\'est à cause de moi...' },
          D: { p: 'Tu auras une autre activité.', r: 'Tout seul ?' }
        }
      }
    },

    {
      id: 'haut-potentiel-decroche', cat: 'inclusion', titre: 'Un élève à haut potentiel décroche',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "Un élève identifié à haut potentiel a d'excellents résultats à l'oral mais rend des copies quasi vides, s'ennuie visiblement et commence à perturber.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu échanges avec lui sur ce qui le démotive, tu lui proposes des tâches plus complexes et plus ouvertes, et tu en parles avec le professeur principal et le psychologue de l'Éducation nationale pour un accompagnement cohérent.",
          fb: "Un haut potentiel n'est pas une garantie de réussite : l'ennui et les difficultés à l'écrit peuvent mener au décrochage. Le défi intellectuel et le suivi en équipe sont essentiels." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis qu\'avec son potentiel, il n\'a pas d\'excuse.',
          fb: "Le reproche ignore les difficultés réelles qui peuvent accompagner un haut potentiel." },
        { k: 'C', v: 'acceptable', t: 'Tu lui donnes plus d\'exercices pour l\'occuper.',
          fb: "Plus de la même chose renforce souvent l'ennui. Il a besoin de tâches différentes, pas de plus de tâches." },
        { k: 'D', v: 'eviter', t: 'Tu le laisses faire : il réussira de toute façon.',
          fb: "Les copies vides montrent qu'il ne réussit pas. Sans aide, le décrochage s'installe." }
      ],
      grille: {
        valeurs: 'Droit de chacun à progresser, prise en compte des besoins particuliers.',
        cadre: PLANS + ' (un PAP peut être envisagé si des troubles sont associés).',
        immediat: 'Entretien, tâches enrichies.',
        moyen: 'Suivi avec le psychologue de l\'Éducation nationale et le professeur principal.',
        acteurs: 'Psychologue de l\'Éducation nationale, professeur principal, famille.',
        prevention: 'Différencier aussi vers le haut.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, groupe: [0, 2], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'C\'est trop simple, je m\'ennuie.', t: 900 }],
        repliques: {
          A: { p: 'J\'ai un problème plus ouvert pour toi. Et parlons-en à la fin.', r: 'Ah, ça c\'est intéressant !' },
          B: { p: 'Avec ton potentiel, pas d\'excuse.', r: 'Vous comprenez rien.' },
          C: { p: 'Fais-en dix de plus.', r: 'Pfff...' },
          D: { p: 'Fais comme tu veux.', r: 'Je dessine, alors.' }
        }
      }
    },

    {
      id: 'parents-refusent-aide', cat: 'inclusion', titre: 'En équipe éducative, des parents refusent le dispositif d\'aide',
      tags: ['tous niveaux'], source: NICE25,
      texte: "Lors d'une équipe éducative, l'équipe propose de mettre en place un PAP pour un élève en grande difficulté. Les parents, séparés, se disputent, et l'un d'eux refuse : « Mon fils n'est pas malade. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu aides à recentrer l'échange sur l'élève, tu expliques concrètement ce que le PAP changerait en classe, sans étiqueter l'enfant, et tu respectes le fait que la décision appartient aux parents ; en attendant, tu continues à différencier ton enseignement.",
          fb: "Le PAP ne peut pas être imposé contre l'avis de la famille. Rassurer sur son sens (des adaptations, pas un diagnostic) et rester centré sur l'élève est la meilleure chance d'adhésion." },
        { k: 'B', v: 'eviter', t: 'Tu expliques que l\'équipe mettra le PAP en place de toute façon.',
          fb: "Le PAP repose sur l'accord des responsables légaux : il ne peut pas être imposé." },
        { k: 'C', v: 'eviter', t: 'Tu prends parti pour le parent favorable au dispositif.',
          fb: "Entrer dans le conflit parental te fait perdre ta position et nuit à l'élève." },
        { k: 'D', v: 'acceptable', t: 'Tu acceptes le refus et tu ne fais rien de plus.',
          fb: "Le refus doit être respecté, mais rien n'empêche d'adapter ton enseignement au quotidien." }
      ],
      grille: {
        valeurs: 'Intérêt de l\'élève, respect de l\'autorité parentale, coopération école-famille.',
        cadre: PLANS + " ; le PAP est mis en place avec l'accord de la famille.",
        immediat: 'Recentrer sur l\'élève, expliquer.',
        moyen: 'Nouvelle rencontre, différenciation en classe.',
        acteurs: 'Chef d\'établissement, médecin scolaire, psychologue de l\'Éducation nationale, famille.',
        prevention: 'Préparer les équipes éducatives et présenter les dispositifs sans jargon.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Mon fils n\'est pas malade, pas de PAP !', t: 700 }],
        repliques: {
          A: { p: 'Ce ne sont que des adaptations en classe, pour l\'aider. C\'est vous qui décidez.', r: 'Vu comme ça... je vais réfléchir.', qui: 'visiteur' },
          B: { p: 'On le fera quand même.', r: 'Vous n\'avez pas le droit !', qui: 'visiteur' },
          C: { p: 'Votre ex-conjoint a raison.', r: 'Évidemment, vous êtes de son côté !', qui: 'visiteur' },
          D: { p: 'Très bien, on laisse tomber.', r: 'Merci.', qui: 'visiteur' }
        }
      }
    },

    // =============== PARENTS ET PARTENAIRES ===============
    {
      id: 'message-agressif-note', cat: 'parents', titre: 'Un parent envoie un message agressif au sujet d\'une note',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un soir, tu reçois sur la messagerie de l'ENT un message très agressif d'un parent : il conteste une note, t'accuse d'incompétence et écrit « vous allez avoir des problèmes ».",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu ne réponds pas à chaud, tu en informes le chef d'établissement, puis tu proposes par un message court et factuel un rendez-vous, si possible avec la direction ou le professeur principal. La phrase menaçante est signalée.",
          fb: "Ne pas répondre sous le coup de l'émotion, s'appuyer sur la direction, proposer un échange cadré. Une menace doit être signalée : la protection fonctionnelle peut être accordée." },
        { k: 'B', v: 'eviter', t: 'Tu réponds le soir même en justifiant longuement ta note.',
          fb: "Une réponse à chaud et défensive entretient l'escalade par écrit." },
        { k: 'C', v: 'eviter', t: 'Tu modifies la note pour éviter les ennuis.',
          fb: "Céder à la pression remet en cause ton évaluation et ton autorité." },
        { k: 'D', v: 'acceptable', t: 'Tu ne réponds pas et tu attends que ça passe.',
          fb: "Éviter de répondre à chaud est bien, mais la direction doit être informée, surtout en cas de menace." }
      ],
      grille: {
        valeurs: 'Coopération école-famille, respect des personnels.',
        cadre: PROTF + ' ; cadre des échanges avec les familles (ENT, rendez-vous).',
        immediat: 'Pas de réponse à chaud, information de la direction.',
        moyen: 'Rendez-vous cadré, explication de la note.',
        acteurs: 'Chef d\'établissement, professeur principal.',
        prevention: 'Critères d\'évaluation explicites, communication régulière avec les familles.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'prof', txt: '« Vous allez avoir des problèmes »...', t: 600 }, { qui: 'visiteur', txt: 'Vous avez reçu un message inquiétant ?', t: 2400 }],
        repliques: {
          A: { p: 'Oui, je vous le transmets. Je propose un rendez-vous avec vous.', r: 'Bien. Je vous accompagnerai.', qui: 'visiteur' },
          B: { p: 'Je lui ai répondu hier soir, longuement.', r: 'Ah... ça n\'a pas calmé les choses.', qui: 'visiteur' },
          C: { p: 'J\'ai changé la note.', r: 'Les autres parents vont demander pareil.', qui: 'visiteur' },
          D: { p: 'Je n\'ai rien fait.', r: 'Il fallait me prévenir.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'notation-parcoursup', cat: 'parents', titre: 'Des parents trouvent la notation trop sévère pour Parcoursup',
      tags: ['lycée'], source: CPE25,
      texte: "Des parents d'élèves de terminale demandent à te rencontrer : ils estiment que ta notation est trop sévère et qu'elle va nuire au dossier Parcoursup de leurs enfants.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu acceptes le rendez-vous, tu présentes tes critères d'évaluation et la progression de la classe, tu écoutes leurs inquiétudes, et tu vérifies avec l'équipe disciplinaire que les pratiques de notation sont harmonisées.",
          fb: "Expliquer ses critères, écouter, et se situer par rapport à l'équipe : c'est la transparence attendue d'une évaluation qui compte pour l'orientation." },
        { k: 'B', v: 'eviter', t: 'Tu refuses le rendez-vous : la notation relève de ta liberté pédagogique.',
          fb: "La liberté pédagogique n'empêche pas d'expliquer ses évaluations aux familles." },
        { k: 'C', v: 'eviter', t: 'Tu promets de remonter les notes du trimestre.',
          fb: "Changer les notes sous la pression fausse l'évaluation et crée des inégalités." },
        { k: 'D', v: 'acceptable', t: 'Tu renvoies les parents vers le CPE.',
          fb: "Le CPE peut accompagner, mais c'est à toi d'expliquer ta notation." }
      ],
      grille: {
        valeurs: 'Transparence, équité, coopération avec les familles.',
        cadre: "Référentiel des compétences professionnelles (évaluer les progrès et les acquis des élèves ; coopérer avec les parents) ; liberté pédagogique dans le respect des programmes et du travail d'équipe.",
        immediat: 'Accepter l\'échange.',
        moyen: 'Harmonisation avec l\'équipe disciplinaire.',
        acteurs: 'Équipe disciplinaire, professeur principal, chef d\'établissement.',
        prevention: 'Communiquer les critères d\'évaluation en début d\'année.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Vos notes vont pénaliser nos enfants sur Parcoursup !', t: 700 }],
        repliques: {
          A: { p: 'Je vais vous montrer mes critères et la progression de la classe.', r: 'D\'accord, nous vous écoutons.', qui: 'visiteur' },
          B: { p: 'Ma notation ne se discute pas.', r: 'Nous irons voir le proviseur.', qui: 'visiteur' },
          C: { p: 'Je vais remonter les notes.', r: 'Parfait.', qui: 'visiteur' },
          D: { p: 'Voyez le CPE.', r: 'C\'est vous qui notez, pourtant.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'attestation-separation', cat: 'parents', titre: 'Un parent en séparation te demande une attestation',
      tags: ['tous niveaux'], source: NICE25,
      texte: "Un père en instance de divorce te demande, sur conseil de son avocat, une attestation indiquant qu'il s'occupe seul de la scolarité de son enfant et que la mère est absente.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu refuses poliment de rédiger une attestation qui prendrait parti, tu rappelles que les deux parents ont les mêmes droits d'information sur la scolarité, et tu l'orientes vers le chef d'établissement pour toute demande officielle.",
          fb: "L'école reste neutre dans les conflits parentaux. Les deux parents, sauf décision de justice contraire, ont accès aux mêmes informations." },
        { k: 'B', v: 'eviter', t: 'Tu rédiges l\'attestation : c\'est vrai que tu vois surtout le père.',
          fb: "Ton attestation serait utilisée dans un conflit judiciaire : tu sortirais de ta neutralité." },
        { k: 'C', v: 'eviter', t: 'Tu préviens la mère de la démarche du père.',
          fb: "Tu entres toi-même dans le conflit." },
        { k: 'D', v: 'acceptable', t: 'Tu refuses, sans plus d\'explication.',
          fb: "La décision est juste, mais orienter vers la direction et rappeler le cadre aurait évité l'incompréhension." }
      ],
      grille: {
        valeurs: 'Neutralité, intérêt de l\'enfant, égalité des parents.',
        cadre: "Autorité parentale conjointe : les deux parents ont droit à l'information sur la scolarité, sauf décision de justice ; neutralité de l'agent public.",
        immediat: 'Refus poli, orientation vers la direction.',
        moyen: 'Vigilance sur les informations transmises aux deux parents.',
        acteurs: 'Chef d\'établissement, CPE, professeur principal.',
        prevention: 'Connaître la situation familiale et les décisions de justice éventuelles (via la direction).'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Il me faut une attestation pour mon avocat.', t: 700 }],
        repliques: {
          A: { p: 'Je ne peux pas prendre parti. Pour une demande officielle, voyez le proviseur.', r: 'Je comprends.', qui: 'visiteur' },
          B: { p: 'D\'accord, je vous l\'écris.', r: 'Merci, ça va beaucoup m\'aider.', qui: 'visiteur' },
          C: { p: 'Je vais en parler à la mère.', r: 'De quoi vous mêlez-vous ?', qui: 'visiteur' },
          D: { p: 'Non.', r: 'Pourquoi ?', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'voyage-impaye', cat: 'parents', titre: 'Des familles ne peuvent pas payer le voyage scolaire',
      tags: ['tous niveaux', 'sortie scolaire'], source: NICE25,
      texte: "Tu organises un voyage scolaire d'une semaine. Deux familles t'annoncent qu'elles ne pourront pas payer et que leurs enfants resteront donc au lycée.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu remercies les familles de t'avoir prévenu et tu les orientes, discrètement, vers l'assistant social et le gestionnaire : fonds sociaux, aides de partenaires et financements du projet peuvent permettre la participation de tous.",
          fb: "Aucun élève ne doit être exclu d'un voyage pour raison financière. L'établissement dispose de leviers, à mobiliser avec discrétion." },
        { k: 'B', v: 'eviter', t: 'Tu acceptes : c\'est leur choix.',
          fb: "Ce n'est pas un choix mais une contrainte, et elle crée une inégalité entre élèves." },
        { k: 'C', v: 'eviter', t: 'Tu lances une collecte dans la classe pour ces deux élèves.',
          fb: "L'intention est généreuse, mais tu exposes publiquement la situation des familles." },
        { k: 'D', v: 'acceptable', t: 'Tu payes toi-même une partie du voyage.',
          fb: "Le geste est généreux mais ce n'est pas ton rôle, et ce n'est pas une solution durable." }
      ],
      grille: {
        valeurs: 'Égalité, solidarité, discrétion.',
        cadre: "Principe de non-exclusion pour raison financière lors des sorties et voyages ; fonds sociaux.",
        immediat: 'Orienter discrètement vers les aides.',
        moyen: 'Montage financier du voyage avec le gestionnaire, recherche de financements.',
        acteurs: 'Assistant social, gestionnaire, chef d\'établissement, familles.',
        prevention: 'Construire le budget des voyages en prévoyant les aides dès le départ.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'On ne pourra pas payer le voyage...', t: 700 }],
        repliques: {
          A: { p: 'Merci de me le dire. L\'assistante sociale peut vous aider, discrètement.', r: 'Ah, merci beaucoup.', qui: 'visiteur' },
          B: { p: 'Je comprends, il restera au lycée.', r: 'Il va être déçu...', qui: 'visiteur' },
          C: { p: 'Je vais faire une collecte en classe.', r: 'Tout le monde va savoir...', qui: 'visiteur' },
          D: { p: 'Je vais payer une partie.', r: 'Je ne peux pas accepter...', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'depart-tot-sport', cat: 'parents', titre: 'Un parent demande que son enfant parte plus tôt pour ses entraînements',
      tags: ['tous niveaux'], source: NICE25,
      texte: "Une mère te demande que son fils quitte le cours chaque vendredi à 15 h pour ses entraînements sportifs, et que tu lui remettes les devoirs.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu expliques que tu ne peux pas autoriser seul une absence régulière, qui touche à l'obligation d'assiduité, et tu l'orientes vers le CPE et le chef d'établissement, qui étudieront si un aménagement est possible (par exemple dans le cadre d'un dispositif sportif).",
          fb: "Une absence hebdomadaire n'est pas une demande ponctuelle : elle relève de l'établissement. Certains dispositifs permettent de concilier sport et études." },
        { k: 'B', v: 'eviter', t: 'Tu acceptes : le sport, c\'est important.',
          fb: "Tu n'as pas le pouvoir d'autoriser une absence régulière." },
        { k: 'C', v: 'eviter', t: 'Tu refuses sèchement : l\'école passe avant le sport.',
          fb: "Le cadre est juste, mais un refus sec ferme la porte à une solution qui pourrait exister." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes de faire une demande écrite.',
          fb: "Le circuit est bon, mais il faut préciser à qui l'adresser et pourquoi tu ne peux pas décider." }
      ],
      grille: {
        valeurs: 'Assiduité, équité, épanouissement de l\'élève.',
        cadre: "Obligation d'assiduité (article L511-1 du Code de l'éducation) ; autorisations d'absence décidées par l'établissement ; dispositifs sportifs aménagés.",
        immediat: 'Orienter vers le CPE et la direction.',
        moyen: 'Étude d\'un éventuel aménagement.',
        acteurs: 'CPE, chef d\'établissement, famille.',
        prevention: 'Informer les familles des règles d\'absence en début d\'année.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Il doit partir à 15 h chaque vendredi pour le tennis.', t: 700 }],
        repliques: {
          A: { p: 'Je ne peux pas l\'autoriser seul. Le CPE étudiera s\'il existe un aménagement.', r: 'D\'accord, je vais le voir.', qui: 'visiteur' },
          B: { p: 'Pas de problème.', r: 'Merci !', qui: 'visiteur' },
          C: { p: 'L\'école passe avant le sport.', r: 'Vous ne comprenez pas son niveau !', qui: 'visiteur' },
          D: { p: 'Faites une demande écrite.', r: 'À qui ?', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'parent-sortie-lycee', cat: 'parents', titre: 'Un parent t\'interpelle à la sortie du lycée',
      tags: ['tous niveaux'], source: CREE,
      texte: "À la sortie du lycée, un parent t'interpelle devant d'autres élèves et parents pour discuter longuement des problèmes de comportement de son enfant.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'accueilles poliment, tu expliques que ce n'est pas le bon lieu pour en parler sereinement, et tu proposes un rendez-vous rapide dans l'établissement, avec le professeur principal si besoin.",
          fb: "Les échanges sur un élève se font dans un cadre approprié, à l'abri des oreilles des autres. Proposer vite un rendez-vous montre que tu prends la demande au sérieux." },
        { k: 'B', v: 'eviter', t: 'Tu discutes de son enfant sur le trottoir, devant tout le monde.',
          fb: "Tu exposes l'élève et sa famille devant d'autres personnes." },
        { k: 'C', v: 'eviter', t: 'Tu l\'ignores et tu pars.',
          fb: "Ignorer un parent abîme la relation école-famille." },
        { k: 'D', v: 'acceptable', t: 'Tu lui dis de prendre rendez-vous via l\'ENT.',
          fb: "Le circuit est bon, mais proposer toi-même un créneau rapide montre ta disponibilité." }
      ],
      grille: {
        valeurs: 'Coopération école-famille, discrétion.',
        cadre: "Référentiel des compétences professionnelles (coopérer avec les parents d'élèves).",
        immediat: 'Accueil poli, proposition de rendez-vous.',
        moyen: 'Rendez-vous préparé.',
        acteurs: 'Professeur principal, CPE.',
        prevention: 'Communiquer clairement les modalités de rendez-vous.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Monsieur ! Il faut qu\'on parle de mon fils, là, maintenant !', t: 700 }],
        repliques: {
          A: { p: 'Bonjour. Ici, ce n\'est pas l\'idéal. Je vous propose demain 17 h, au lycée ?', r: 'D\'accord, merci.', qui: 'visiteur' },
          B: { p: 'Alors, votre fils, il est insupportable...', r: 'Tout le monde écoute, là !', qui: 'visiteur' },
          C: { p: '...', r: 'Hé ! Je vous parle !', qui: 'visiteur' },
          D: { p: 'Prenez rendez-vous par l\'ENT.', r: 'Bon...', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'desaccord-cpe', cat: 'parents', titre: 'Désaccord avec le CPE sur une sanction',
      tags: ['tous niveaux'], source: CREE,
      texte: "Après un incident dans ton cours, tu estimes que l'élève mérite une exclusion temporaire. Le CPE, lui, propose une mesure de responsabilisation. Il te le dit devant l'élève.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu proposes d'en discuter tous les deux, sans l'élève, tu exposes les faits et ton point de vue, en rappelant que la décision de sanction revient au chef d'établissement, et tu acceptes la décision prise.",
          fb: "Les désaccords entre adultes se règlent à l'écart des élèves. La sanction relève du chef d'établissement : ton rôle est de rapporter les faits." },
        { k: 'B', v: 'eviter', t: 'Tu contestes vivement le CPE devant l\'élève.',
          fb: "L'élève assiste à un conflit entre adultes et en tire profit." },
        { k: 'C', v: 'eviter', t: 'Tu décides toi-même d\'exclure l\'élève de tes cours pour une semaine.',
          fb: "Ce n'est pas une décision qui t'appartient : seule une punition ponctuelle relève de toi." },
        { k: 'D', v: 'acceptable', t: 'Tu acceptes sans rien dire, mais tu ne signaleras plus d\'incidents.',
          fb: "Tu évites le conflit, mais renoncer à signaler affaiblit tout le travail d'équipe." }
      ],
      grille: {
        valeurs: 'Cohérence éducative, travail d\'équipe.',
        cadre: "Les sanctions relèvent du chef d'établissement ou du conseil de discipline (article R511-13 du Code de l'éducation) ; mesure de responsabilisation (modalités revues par le décret du 16 juillet 2026).",
        immediat: 'Différer la discussion, à l\'écart de l\'élève.',
        moyen: 'Échange sur les faits, acceptation de la décision, suivi de l\'élève.',
        acteurs: 'CPE, chef d\'établissement.',
        prevention: 'Partager en équipe une politique éducative commune.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 3, ambiance: 'silence_tendu', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'visiteur', txt: 'Je pense qu\'une mesure de responsabilisation suffira.', t: 700 }],
        repliques: {
          A: { p: 'Parlons-en tous les deux, dans votre bureau.', r: 'Bonne idée.', qui: 'visiteur' },
          B: { p: 'Vous êtes toujours trop gentil !', r: 'Ils se disputent, hihi.' },
          C: { p: 'Il est exclu de mes cours pour une semaine.', r: 'Vous ne pouvez pas décider ça.', qui: 'visiteur' },
          D: { p: '... très bien.', r: 'Trop facile.' }
        }
      }
    },

    {
      id: 'pfmp-sans-stage', cat: 'parents', titre: 'À deux semaines de la PFMP, un élève n\'a pas de stage',
      tags: ['lycée pro'], source: CREE,
      texte: "La PFMP commence dans deux semaines. Un élève de 1re bac pro n'a toujours pas trouvé d'entreprise. Il dit avoir « tout essayé » et semble découragé.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais le point avec lui sur ses démarches, tu l'aides concrètement (liste d'entreprises, appels préparés, CV), et tu sollicites le bureau des entreprises et le DDFPT, car la recherche des lieux de stage n'incombe pas au seul élève.",
          fb: "L'établissement accompagne la recherche de PFMP. Le bureau des entreprises et le réseau de l'équipe sont faits pour ces situations." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis que c\'est sa responsabilité et qu\'il aura zéro s\'il ne trouve pas.',
          fb: "L'équipe a un rôle d'accompagnement, et une note ne sanctionne pas une difficulté à trouver un stage." },
        { k: 'C', v: 'acceptable', t: 'Tu lui donnes une liste d\'entreprises à appeler.',
          fb: "C'est une aide, mais elle ne suffit pas pour un élève découragé : il faut l'accompagner et mobiliser l'établissement." },
        { k: 'D', v: 'eviter', t: 'Tu lui proposes de faire son stage chez un membre de sa famille, même hors métier.',
          fb: "La PFMP doit correspondre au référentiel du diplôme : un stage hors métier ne permet pas d'acquérir les compétences visées." }
      ],
      grille: {
        valeurs: 'Égalité des chances, accompagnement vers l\'insertion.',
        cadre: PFMP + ' ; référentiel du diplôme.',
        immediat: 'Point sur les démarches, aide concrète.',
        moyen: 'Bureau des entreprises, DDFPT, réseau de l\'équipe ; information de la famille.',
        acteurs: 'Bureau des entreprises, DDFPT, professeur principal, famille.',
        prevention: 'Lancer la recherche de stage tôt et l\'accompagner en classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 7, groupe: [], ambiance: 'calme', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'J\'ai tout essayé, personne veut de moi.', t: 900 }],
        repliques: {
          A: { p: 'On regarde tes démarches ensemble, et j\'alerte le bureau des entreprises.', r: 'Merci, je me sens moins seul.' },
          B: { p: 'C\'est ton problème. Pas de stage, zéro.', r: '...' },
          C: { p: 'Tiens, une liste d\'entreprises.', r: 'J\'ose pas appeler...' },
          D: { p: 'Va chez ton oncle, même si c\'est pas ton métier.', r: 'Ça compte quand même ?' }
        }
      }
    },

    {
      id: 'tuteur-mecontent', cat: 'parents', titre: 'En visite de stage, le tuteur se plaint fortement de l\'élève',
      tags: ['lycée pro'], source: CREE,
      texte: "Lors de ta visite en entreprise, le tuteur te dit, devant l'élève, qu'il est « nul, toujours en retard » et qu'il ne veut plus de lui.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu écoutes le tuteur, tu lui demandes des faits précis, tu entends aussi l'élève, et tu proposes un échange à trois pour fixer des objectifs clairs ; si la poursuite est impossible, tu en informes le DDFPT pour décider de la suite, conformément à la convention.",
          fb: "Des faits plutôt que des jugements, et l'élève entendu lui aussi. La convention encadre la PFMP, et le DDFPT décide si elle doit être interrompue." },
        { k: 'B', v: 'eviter', t: 'Tu prends le parti du tuteur et tu reproches à l\'élève son attitude devant lui.',
          fb: "L'élève n'est pas entendu et il est humilié devant son tuteur." },
        { k: 'C', v: 'eviter', t: 'Tu défends l\'élève contre le tuteur.',
          fb: "Tu perds le lien avec l'entreprise sans avoir examiné les faits." },
        { k: 'D', v: 'acceptable', t: 'Tu retires l\'élève de l\'entreprise immédiatement.',
          fb: "C'est parfois nécessaire, mais la décision doit être prise après avoir entendu chacun, avec le DDFPT." }
      ],
      grille: {
        valeurs: 'Équité, accompagnement, partenariat avec l\'entreprise.',
        cadre: PFMP + '.',
        immediat: 'Écouter chacun, demander des faits.',
        moyen: 'Objectifs fixés à trois, suivi, décision avec le DDFPT si nécessaire.',
        acteurs: 'Tuteur, DDFPT, professeur principal, famille.',
        prevention: 'Préparer les élèves aux attentes de l\'entreprise (ponctualité, posture).'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 3, seul: true, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Il est nul, toujours en retard, je n\'en veux plus.', t: 700 }],
        repliques: {
          A: { p: 'Pouvez-vous me donner des faits précis ? Et toi, qu\'en penses-tu ?', r: 'Je prends le bus de 7 h, il est souvent en retard...' },
          B: { p: 'Tu as entendu ? Tu me fais honte.', r: '...' },
          C: { p: 'Vous êtes trop dur avec lui.', r: 'Alors gardez-le, vous !', qui: 'visiteur' },
          D: { p: 'Il part aujourd\'hui.', r: 'Et ma PFMP ?' }
        }
      }
    },

    {
      id: 'tuteur-taches-hors-diplome', cat: 'parents', titre: 'Un tuteur fait faire à l\'élève des tâches sans rapport avec son diplôme',
      tags: ['lycée pro'], source: CREE,
      texte: "Un élève en PFMP te confie qu'il passe ses journées à faire le ménage et des courses pour son tuteur, sans jamais pratiquer les activités de son métier.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends contact avec le tuteur pour rappeler les activités prévues par l'annexe pédagogique de la convention, tu informes le DDFPT, et si la situation ne change pas, l'établissement peut mettre fin à la PFMP et trouver un autre lieu.",
          fb: "La convention et son annexe pédagogique fixent les activités. L'entreprise doit les respecter ; à défaut, l'établissement protège l'élève." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis de patienter : c\'est comme ça partout au début.',
          fb: "La PFMP doit permettre d'acquérir les compétences du diplôme. Laisser faire, c'est valider un détournement." },
        { k: 'C', v: 'eviter', t: 'Tu lui conseilles de ne plus y aller.',
          fb: "L'élève serait en absence injustifiée. C'est à l'établissement d'agir." },
        { k: 'D', v: 'acceptable', t: 'Tu notes la situation dans son évaluation de stage.',
          fb: "C'est utile pour la trace, mais il faut agir tout de suite auprès du tuteur et du DDFPT." }
      ],
      grille: {
        valeurs: 'Protection de l\'élève, qualité de la formation.',
        cadre: PFMP + ' ; activités définies par l\'annexe pédagogique.',
        immediat: 'Rappel au tuteur, information du DDFPT.',
        moyen: 'Suivi, éventuellement fin de la PFMP et nouveau lieu.',
        acteurs: 'DDFPT, tuteur, chef d\'établissement, famille.',
        prevention: 'Vérifier les lieux de PFMP et visiter rapidement en début de période.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 2, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Je fais que le ménage et les courses du patron...', t: 900 }],
        repliques: {
          A: { p: 'Ce n\'est pas ce que prévoit ta convention. J\'appelle ton tuteur et le DDFPT.', r: 'Merci !' },
          B: { p: 'Patiente, c\'est normal au début.', r: 'Ça fait trois semaines...' },
          C: { p: 'N\'y retourne plus.', r: 'Je vais avoir des absences ?' },
          D: { p: 'Je le noterai dans ton évaluation.', r: 'Et en attendant ?' }
        }
      }
    },

    {
      id: 'parent-menacant-reunion', cat: 'parents', titre: 'Un parent devient menaçant pendant la rencontre parents-professeurs',
      tags: ['tous niveaux'], source: CREE,
      texte: "Lors de la rencontre parents-professeurs, un père s'énerve en entendant tes remarques sur son fils. Il se lève, hausse le ton et te menace : « Faites attention à vous. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu restes calme, tu mets fin à l'entretien en proposant de le reprendre plus tard avec la direction, tu ne restes pas seul et tu sollicites un collègue ou un membre de la direction ; tu rapportes ensuite les faits par écrit au chef d'établissement.",
          fb: "Ta sécurité passe d'abord : mettre fin à l'échange, ne pas rester seul, alerter. La menace doit être signalée : la protection fonctionnelle peut être accordée, et une plainte est possible." },
        { k: 'B', v: 'eviter', t: 'Tu réponds sur le même ton.',
          fb: "L'escalade augmente le risque et peut te mettre en difficulté." },
        { k: 'C', v: 'eviter', t: 'Tu continues l\'entretien comme si de rien n\'était.',
          fb: "Poursuivre face à une menace t'expose et banalise les propos." },
        { k: 'D', v: 'acceptable', t: 'Tu mets fin à l\'entretien, sans en parler à la direction.',
          fb: "Mettre fin à l'échange est juste, mais une menace doit être signalée pour que tu sois protégé." }
      ],
      grille: {
        valeurs: 'Respect des personnels, sécurité.',
        cadre: PROTF + ' ; signalement de l\'incident à la direction ; dépôt de plainte possible.',
        immediat: 'Calme, fin de l\'entretien, ne pas rester seul.',
        moyen: 'Rapport écrit, protection fonctionnelle, nouvelle rencontre encadrée par la direction.',
        acteurs: 'Chef d\'établissement, collègues, pôle d\'accompagnement des personnels.',
        prevention: 'Organiser les rencontres dans des espaces ouverts et prévenir la direction des entretiens délicats.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Faites attention à vous.', t: 700 }],
        repliques: {
          A: { p: 'Je mets fin à cet entretien. Nous le reprendrons avec la direction.', r: '... C\'est ça.', qui: 'visiteur' },
          B: { p: 'C\'est vous qui allez faire attention !', r: 'Vous me menacez ?', qui: 'visiteur' },
          C: { p: 'Donc, je disais...', r: 'Vous m\'avez entendu ?', qui: 'visiteur' },
          D: { p: 'L\'entretien est terminé.', r: 'On se reverra.', qui: 'visiteur' }
        }
      }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
