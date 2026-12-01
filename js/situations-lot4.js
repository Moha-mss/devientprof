// Lot 4 : « Sécurité » et « Santé ».
// Cadre réglementaire vérifié dans docs/veille-reglementaire.md (décembre 2026).
// Les premiers gestes décrits suivent les consignes générales de secourisme ; ils ne remplacent pas une formation (PSC1, gestes qui sauvent).

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const NICE25 = 'Rapport du jury CRPE, académie de Nice, session 2025 (situation adaptée au second degré)';
  const SURV = 'obligation de surveillance des élèves';
  const PPMS = "plan particulier de mise en sûreté (PPMS) unifié depuis la circulaire du 8 juin 2023 : postures d'évacuation, de mise à l'abri, ou « s'échapper, se cacher »";
  const PAI = "projet d'accueil individualisé (PAI) : il précise la conduite à tenir et les traitements d'urgence que les personnels peuvent administrer";
  const SECOURS = 'numéros d\'urgence : 15 (SAMU), 18 (pompiers), 17 (police), 112 (numéro européen)';
  const ACCIDENT = "déclaration d'accident scolaire auprès de la direction";

  const lot = [

    // =============== SÉCURITÉ ===============
    {
      id: 'alarme-evaluation', cat: 'securite', titre: 'L\'alarme incendie sonne en pleine évaluation',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu fais passer une évaluation écrite à une classe de 1re. L'alarme incendie se déclenche. Deux élèves demandent : « C'est sûrement un exercice, on peut finir ? »",
      choix: [
        { k: 'A', v: 'eviter', t: 'Tu laisses deux minutes pour finir la question en cours.',
          fb: "Chaque minute compte, et personne ne t'annoncera s'il s'agit d'un exercice." },
        { k: 'B', v: 'pertinent', t: "Tu fais sortir tout le monde immédiatement, sans affaires, tu prends ta liste d'élèves, tu fermes la porte sans la verrouiller et tu rejoins le point de rassemblement pour faire l'appel.",
          fb: "On évacue toujours sans délai, exercice ou pas. La liste sert à vérifier au point de rassemblement que personne ne manque." },
        { k: 'C', v: 'eviter', t: 'Tu attends une annonce de la vie scolaire pour savoir si c\'est un exercice.',
          fb: "L'alarme est l'ordre d'évacuer. Attendre une confirmation fait perdre un temps décisif." },
        { k: 'D', v: 'eviter', t: 'Tu fais sortir les élèves, puis tu restes ramasser les copies.',
          fb: "Tu dois sortir avec tes élèves : ils restent sous ta responsabilité pendant toute l'évacuation." }
      ],
      grille: {
        valeurs: 'Sécurité des élèves, responsabilité de l\'adulte.',
        cadre: "Règlement de sécurité incendie des établissements recevant du public ; consignes et plan d'évacuation de l'établissement ; exercices d'évacuation obligatoires ; " + SURV + '.',
        immediat: 'Évacuation immédiate, porte fermée, pas d\'ascenseur, appel au point de rassemblement, signalement immédiat de tout élève manquant.',
        moyen: 'Reprogrammer ou neutraliser l\'évaluation.',
        acteurs: 'Chef d\'établissement, assistant de prévention, vie scolaire.',
        prevention: 'Connaître le plan d\'évacuation de chacune de ses salles et repérer les élèves qui auront besoin d\'aide.'
      },
      scene: {
        decor: 'salle_classe', type: 'alarme', evacuer: true, groupe: [3, 8], ambiance: 'calme', travail: false,
        intro: [{ qui: 3, txt: 'C\'est un exercice, on peut finir ?', t: 1500 }],
        repliques: {
          A: { p: 'Deux minutes, pas plus.', r: 'On finit vite !', qui: 3 },
          B: { p: 'On sort tout de suite, sans les affaires !', r: 'On y va.', qui: 3 },
          C: { p: 'Attendons de savoir si c\'est un exercice.', r: 'Ça sent bizarre, non ?', qui: 8 },
          D: { p: 'Sortez, je ramasse les copies.', r: 'Vous venez pas ?', qui: 8 }
        }
      }
    },

    {
      id: 'ppms-intrusion', cat: 'securite', titre: 'Alerte PPMS intrusion pendant ton cours',
      tags: ['tous niveaux'], source: CREE,
      texte: "En plein cours, le signal d'alerte « intrusion » du PPMS retentit. Tu ne sais pas où se trouve la menace. Les élèves s'inquiètent et certains se lèvent.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu appliques la posture prévue : tu verrouilles ou bloques la porte, tu éteins la lumière, tu éloignes les élèves des portes et fenêtres, tu imposes le silence et la mise en silencieux des téléphones, et tu attends les consignes ou l'arrivée des forces de l'ordre.",
          fb: "Sans savoir où est la menace, se cacher et s'enfermer est la posture de base. Le silence et l'invisibilité protègent la classe." },
        { k: 'B', v: 'eviter', t: 'Tu fais sortir la classe vers le point de rassemblement, comme pour un incendie.',
          fb: "Évacuer sans connaître la position de la menace peut exposer les élèves. Ce n'est pas la conduite d'une alerte intrusion, sauf consigne contraire." },
        { k: 'C', v: 'eviter', t: 'Tu sors dans le couloir pour voir ce qui se passe.',
          fb: "Tu t'exposes et tu laisses la classe sans adulte, la porte ouverte." },
        { k: 'D', v: 'acceptable', t: 'Tu fermes la porte et tu poursuis le cours à voix basse.',
          fb: "La porte fermée est un bon réflexe, mais la classe doit être mise à l'abri, loin des ouvertures, lumière éteinte et en silence." }
      ],
      grille: {
        valeurs: 'Sécurité, protection des élèves, sang-froid.',
        cadre: PPMS + ' ; deux exercices PPMS par an, distincts des exercices incendie.',
        immediat: 'Verrouiller, éteindre, s\'éloigner des ouvertures, silence, attendre.',
        moyen: 'Après l\'alerte : faire l\'appel, rassurer, signaler tout élève manquant, temps d\'échange avec la classe.',
        acteurs: 'Chef d\'établissement, forces de l\'ordre, infirmier, psychologue de l\'Éducation nationale après un événement réel.',
        prevention: 'Connaître la posture prévue pour chaque salle et participer sérieusement aux exercices.'
      },
      scene: {
        decor: 'salle_classe', type: 'confinement', groupe: [2, 9], ambiance: 'bavardage', travail: false,
        ambiances: { A: 'silence', B: 'agitation', C: 'agitation', D: 'chuchotement' },
        intro: [{ qui: 9, txt: 'C\'est quoi cette sonnerie ?', t: 2100 }],
        repliques: {
          A: { p: 'Porte bloquée, lumière éteinte. Tous au fond, en silence.', r: '...', qui: 2 },
          B: { p: 'Tout le monde dehors, vite !', r: 'Mais il y a quelqu\'un dans le couloir ?', qui: 9 },
          C: { p: 'Je vais voir ce qui se passe.', r: 'Monsieur, ne nous laissez pas !', qui: 9 },
          D: { p: 'Je ferme. Continuons à voix basse.', r: 'On reste devant la fenêtre ?', qui: 2 }
        }
      }
    },

    {
      id: 'exercice-confinement-bavard', cat: 'securite', titre: 'Pendant un exercice de confinement, un élève refuse de se taire',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "Pendant un exercice PPMS de confinement, un élève rit fort, parle et filme la classe avec son téléphone : « C'est qu'un exercice, ça sert à rien ! »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lui demandes à voix basse et fermement de cesser et de ranger son téléphone, en rappelant que l'exercice prépare à une situation réelle, puis tu reprends l'incident avec lui après l'exercice et tu en informes le CPE.",
          fb: "L'exercice n'a de sens que s'il est fait sérieusement. Le recadrage se fait sans casser le silence, et l'échange de fond vient après." },
        { k: 'B', v: 'eviter', t: 'Tu le laisses faire, c\'est seulement un exercice.',
          fb: "En situation réelle, ce comportement mettrait tout le monde en danger. L'exercice sert justement à apprendre les bons réflexes." },
        { k: 'C', v: 'eviter', t: 'Tu le sermonnes à voix haute devant la classe.',
          fb: "Tu brises toi-même le silence qu'exige l'exercice." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes de se taire, sans y revenir ensuite.',
          fb: "Le calme revient, mais le sens de l'exercice et l'usage du téléphone ne sont pas repris." }
      ],
      grille: {
        valeurs: 'Sécurité collective, responsabilité.',
        cadre: PPMS + " ; interdiction de l'utilisation du téléphone portable par les élèves (étendue au lycée à la rentrée 2026).",
        immediat: 'Recadrage à voix basse.',
        moyen: 'Échange après l\'exercice, CPE, retour collectif sur le sens des exercices.',
        acteurs: 'CPE, chef d\'établissement.',
        prevention: 'Expliquer à la classe le sens des exercices avant de les réaliser.'
      },
      scene: {
        decor: 'salle_classe', type: 'telephone', cible: 4, groupe: [3, 5], ambiance: 'chuchotement',
        ambiances: { A: 'silence', B: 'bavardage', C: 'bavardage', D: 'chuchotement' },
        intro: [{ qui: 'cible', txt: 'C\'est qu\'un exercice, ça sert à rien !', t: 900 }],
        repliques: {
          A: { p: '(à voix basse) Tu te tais et tu ranges ça. On en parle après.', r: '... OK.' },
          B: { p: '...', r: 'Regardez, je filme tout !' },
          C: { p: 'TU VAS TE TAIRE, OUI ?!', r: 'Chut, monsieur !', qui: 3 },
          D: { p: 'Chut.', r: 'Pfff.' }
        }
      }
    },

    {
      id: 'coupure-tp', cat: 'securite', titre: 'Un élève se coupe pendant un TP',
      tags: ['lycée pro'], source: CREE,
      texte: "Pendant un TP, un élève se coupe la main avec un outil. La plaie saigne nettement. Ses camarades s'attroupent.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais arrêter le travail et éloigner les élèves, tu fais asseoir le blessé, tu fais comprimer la plaie avec un linge propre ou une compresse (en te protégeant, avec des gants si possible), tu fais prévenir l'infirmier, et tu appelles le 15 si le saignement ne s'arrête pas. Ensuite, tu fais la déclaration d'accident.",
          fb: "Mettre en sécurité, comprimer, alerter. La déclaration d'accident est indispensable, même pour une blessure qui paraît bénigne." },
        { k: 'B', v: 'eviter', t: 'Tu l\'envoies seul à l\'infirmerie et tu poursuis le TP.',
          fb: "Un élève blessé ne se déplace pas seul, et l'atelier doit être sécurisé." },
        { k: 'C', v: 'eviter', t: 'Tu nettoies la plaie toi-même à l\'alcool et tu poses un pansement.',
          fb: "La priorité est d'arrêter le saignement par compression et de faire évaluer la plaie, pas de la soigner soi-même." },
        { k: 'D', v: 'acceptable', t: 'Tu fais comprimer la plaie et accompagner l\'élève à l\'infirmerie, sans autre formalité.',
          fb: "Les premiers gestes sont bons, mais l'accident doit être déclaré à la direction." }
      ],
      grille: {
        valeurs: 'Sécurité, protection de la santé.',
        cadre: SECOURS + ' ; ' + ACCIDENT + " ; règles de sécurité de l'atelier.",
        immediat: 'Arrêt, éloigner, compression, alerte.',
        moyen: 'Déclaration d\'accident, information de la famille, analyse des causes.',
        acteurs: 'Infirmier, DDFPT, chef d\'établissement, famille.',
        prevention: 'Rappel des règles d\'utilisation des outils, EPI adaptés, trousse de secours accessible.'
      },
      scene: {
        decor: 'cuisine', type: 'interpellation', cible: 3, groupe: [2, 4, 9], ambiance: 'agitation', travail: false,
        intro: [{ qui: 'cible', txt: 'Aïe ! Je me suis coupé !', t: 700 }, { qui: 2, txt: 'Il saigne beaucoup !', t: 1800 }],
        repliques: {
          A: { p: 'On arrête tout. Assieds-toi et appuie fort avec cette compresse.', r: 'D\'accord... ça va.' },
          B: { p: 'Va à l\'infirmerie, nous on continue.', r: 'Tout seul ?' },
          C: { p: 'Je mets de l\'alcool et un pansement.', r: 'Aïe, ça brûle !' },
          D: { p: 'Appuie, Inès t\'accompagne à l\'infirmerie.', r: 'Merci.' }
        }
      }
    },

    {
      id: 'refus-epi', cat: 'securite', titre: 'Un élève refuse de porter ses EPI en atelier',
      tags: ['lycée pro'], source: CREE,
      texte: "En atelier, un élève refuse de porter ses lunettes de protection et ses gants : « Ça me gêne, je fais attention de toute façon. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lui expliques calmement que sans EPI il ne peut pas travailler sur le poste, tu lui confies une tâche sans risque en attendant, et tu reprends avec lui l'importance des EPI, en lien avec le DDFPT si le refus persiste.",
          fb: "Pas d'EPI, pas de poste : la règle est non négociable car il en va de sa sécurité. L'explication et le lien avec le métier aident à la faire accepter." },
        { k: 'B', v: 'eviter', t: 'Tu le laisses travailler : il est responsable de lui-même.',
          fb: "Tu es responsable de la sécurité des élèves en atelier. Un accident engagerait ta responsabilité." },
        { k: 'C', v: 'eviter', t: 'Tu l\'exclus de l\'atelier pour le reste de l\'année.',
          fb: "Ce n'est pas une décision qui t'appartient, et la formation professionnelle fait partie de son diplôme." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'obliges à mettre ses EPI sans explication.',
          fb: "La sécurité est assurée, mais sans explication le refus risque de revenir." }
      ],
      grille: {
        valeurs: 'Sécurité, responsabilité, culture professionnelle.',
        cadre: "Règles de sécurité de l'atelier et du règlement intérieur ; obligations de sécurité au travail dans le métier préparé ; " + SURV + '.',
        immediat: 'Pas de poste sans EPI, tâche de repli.',
        moyen: 'Échange, DDFPT, punition prévue par le règlement intérieur si le refus persiste.',
        acteurs: 'DDFPT, CPE, famille.',
        prevention: 'Rappeler les EPI à chaque séance et les relier aux exigences du métier.'
      },
      scene: {
        decor: 'cuisine', type: 'interpellation', cible: 4, groupe: [5], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Les lunettes, ça me gêne. Je fais attention.', t: 900 }],
        repliques: {
          A: { p: 'Sans EPI, pas de poste. En attendant, tu prépares le matériel.', r: 'Bon, je les mets.' },
          B: { p: 'C\'est toi qui vois.', r: 'Cool.' },
          C: { p: 'Tu ne reviendras plus en atelier.', r: 'Mais mon diplôme ?' },
          D: { p: 'Mets-les, c\'est tout.', r: 'Pourquoi ?' }
        }
      }
    },

    {
      id: 'bagarre-cour', cat: 'securite', titre: 'Une bagarre éclate dans la cour sous tes yeux',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "En traversant la cour, tu vois deux élèves se battre violemment. Un attroupement se forme, certains filment.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu interviens d'abord par la voix, tu demandes de l'aide aux adultes proches (vie scolaire), tu fais disperser l'attroupement, tu sépares les élèves sans te mettre en danger, puis tu fais prendre en charge les éventuels blessés et tu rédiges un rapport.",
          fb: "Ne jamais rester seul face à une bagarre : appeler d'autres adultes, faire baisser la tension, disperser le public. Le rapport permet la suite disciplinaire." },
        { k: 'B', v: 'eviter', t: 'Tu continues ton chemin : la surveillance de la cour, ce n\'est pas ton rôle.',
          fb: "Tout adulte de l'établissement doit agir face à une situation de danger." },
        { k: 'C', v: 'eviter', t: 'Tu te jettes seul entre les deux élèves pour les séparer.',
          fb: "Tu risques d'être blessé et d'aggraver la situation. Il faut d'abord la voix et du renfort." },
        { k: 'D', v: 'acceptable', t: 'Tu préviens la vie scolaire et tu attends qu\'elle intervienne.',
          fb: "L'alerte est indispensable, mais ta présence et ta voix peuvent déjà faire baisser la tension et disperser le public." }
      ],
      grille: {
        valeurs: 'Sécurité, protection de l\'intégrité physique.',
        cadre: "Obligation d'intervention de tout personnel ; procédure disciplinaire obligatoire en cas d'acte grave envers un élève (article R421-10 du Code de l'éducation) ; " + SECOURS + '.',
        immediat: 'Voix, renfort, dispersion, séparation prudente.',
        moyen: 'Soins, rapport, entretiens, familles ; attention aux vidéos qui circulent.',
        acteurs: 'Vie scolaire, CPE, chef d\'établissement, infirmier, familles.',
        prevention: 'Repérer les tensions, surveillance des espaces sensibles.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5, 8, 9], ambiance: 'agitation', travail: false,
        intro: [{ qui: 9, txt: 'Baston ! Baston !', t: 800 }],
        repliques: {
          A: { p: 'STOP ! Vie scolaire, venez ! Les autres, on se disperse !', r: '...', qui: 'cible' },
          B: { p: '...', r: 'Filme, filme !', qui: 9 },
          C: { p: 'Arrêtez !', r: 'Aïe, le prof a pris un coup !', qui: 9 },
          D: { p: 'Je vais chercher la vie scolaire.', r: 'Ils continuent !', qui: 9 }
        }
      }
    },

    {
      id: 'eleve-disparu-sortie', cat: 'securite', titre: 'Un élève a disparu pendant une sortie scolaire',
      tags: ['tous niveaux', 'sortie scolaire'], source: CREE,
      texte: "Lors d'une sortie au musée, en recomptant ton groupe avant de repartir, tu constates qu'il manque un élève. Personne ne sait où il est.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu regroupes et sécurises le reste du groupe avec les autres accompagnateurs, tu essaies de joindre l'élève, tu fais rechercher dans les lieux proches avec le personnel du musée, tu préviens immédiatement le chef d'établissement, et tu alertes la police (17) si l'élève n'est pas rapidement retrouvé.",
          fb: "Le reste du groupe reste encadré, les recherches s'organisent, la hiérarchie est prévenue tout de suite, et la police si nécessaire. Le temps est un facteur clé." },
        { k: 'B', v: 'eviter', t: 'Tu laisses le groupe seul pour partir à sa recherche.',
          fb: "Tu risques d'avoir deux problèmes au lieu d'un : le groupe ne doit jamais rester sans encadrement." },
        { k: 'C', v: 'eviter', t: 'Tu repars avec le groupe en pensant qu\'il rentrera seul.',
          fb: "Tu restes responsable de cet élève pendant toute la sortie. On ne repart jamais sans lui." },
        { k: 'D', v: 'acceptable', t: 'Tu attends une demi-heure en espérant qu\'il revienne, avant de prévenir.',
          fb: "Il peut réapparaître, mais attendre sans alerter fait perdre un temps précieux." }
      ],
      grille: {
        valeurs: 'Sécurité, responsabilité de l\'encadrement.',
        cadre: SURV + ' pendant les sorties (taux d\'encadrement) ; ' + SECOURS + '.',
        immediat: 'Sécuriser le groupe, chercher, alerter la direction, puis la police si besoin.',
        moyen: 'Information de la famille par la direction, retour d\'expérience.',
        acteurs: 'Accompagnateurs, chef d\'établissement, personnel du lieu, police, famille.',
        prevention: 'Comptages réguliers, binômes d\'élèves, numéros de téléphone utiles, consignes claires.'
      },
      scene: {
        decor: 'salle_classe', type: 'classe', groupe: [1, 2], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'prof', txt: '...21, 22... il en manque un !', t: 500 }, { qui: 2, txt: 'Je sais pas où il est.', t: 2200 }],
        repliques: {
          A: { p: 'Tout le monde reste avec les accompagnateurs. J\'appelle le lycée.', r: 'D\'accord.', qui: 2 },
          B: { p: 'Attendez ici, je reviens !', r: 'On est tout seuls ?', qui: 2 },
          C: { p: 'Il rentrera seul. On y va.', r: 'On le laisse ?', qui: 1 },
          D: { p: 'Attendons un peu, il va revenir.', r: 'Ça fait longtemps...', qui: 1 }
        }
      }
    },

    {
      id: 'couteau-sac', cat: 'securite', titre: 'Tu aperçois un couteau dans le sac d\'un élève',
      tags: ['collège', 'lycée'], source: CREE,
      texte: "Pendant le cours, un élève ouvre son sac et tu aperçois ce qui ressemble à un couteau. Il ne s'en sert pas et ne semble pas agité.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu restes calme, tu ne te précipites pas sur le sac, tu gardes l'élève dans ton champ de vision et tu fais prévenir discrètement et immédiatement le CPE ou le chef d'établissement, qui prendront la situation en charge.",
          fb: "Une arme dans l'établissement est une situation grave, mais la précipitation peut faire dégénérer. La direction dispose des moyens d'agir et décidera des suites." },
        { k: 'B', v: 'eviter', t: 'Tu fouilles son sac devant la classe.',
          fb: "Tu n'as pas à fouiller un élève, et la confrontation peut mettre la classe en danger." },
        { k: 'C', v: 'eviter', t: 'Tu ne dis rien : il ne s\'en sert pas.',
          fb: "La présence d'une arme est un danger potentiel et doit toujours être signalée." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes, en fin d\'heure, de te remettre l\'objet.',
          fb: "L'intention est bonne, mais il faut alerter la direction sans attendre la fin de l'heure." }
      ],
      grille: {
        valeurs: 'Sécurité collective, sang-froid.',
        cadre: "Introduction d'une arme : procédure disciplinaire et, le cas échéant, information des forces de l'ordre et du procureur ; pas de fouille par un enseignant.",
        immediat: 'Calme, observation, alerte discrète et immédiate.',
        moyen: 'Prise en charge par la direction, entretien, famille, suites disciplinaires et pénales éventuelles.',
        acteurs: 'Chef d\'établissement, CPE, forces de l\'ordre, famille.',
        prevention: 'Climat scolaire, écoute des élèves qui se sentent menacés (une arme est parfois portée par peur).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 9, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'prof', txt: '(c\'est un couteau, dans son sac ?)', t: 700 }],
        repliques: {
          A: { p: '(discrètement) Lina, porte ce mot au CPE, tout de suite.', r: 'D\'accord.', qui: 10 },
          B: { p: 'Vide ton sac sur la table !', r: 'Touchez pas à mes affaires !' },
          C: { p: '...', r: '...' },
          D: { p: 'Tu me donneras ce qu\'il y a dans ton sac à la fin.', r: 'Quoi ? Il y a rien.' }
        }
      }
    },

    {
      id: 'produit-renverse', cat: 'securite', titre: 'Un produit chimique se renverse pendant un TP',
      tags: ['lycée', 'lycée pro'], source: CREE,
      texte: "Pendant un TP, un flacon de produit d'entretien concentré se renverse sur une paillasse. Une odeur forte se dégage et un élève a des éclaboussures sur la main.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais éloigner les élèves et aérer la salle, tu fais rincer abondamment la main de l'élève à l'eau claire, tu consultes la fiche de données de sécurité du produit, tu fais prévenir l'infirmier et tu appelles le 15 en cas de signe inquiétant. Le nettoyage se fait ensuite avec les protections prévues.",
          fb: "Protéger, rincer, s'informer sur le produit, alerter. La fiche de données de sécurité indique les risques et la conduite à tenir." },
        { k: 'B', v: 'eviter', t: 'Tu fais essuyer tout de suite le produit par l\'élève avec du papier.',
          fb: "Manipuler un produit concentré sans protection expose encore l'élève." },
        { k: 'C', v: 'eviter', t: 'Tu continues le TP en ouvrant juste une fenêtre.',
          fb: "L'élève exposé n'est pas pris en charge et le reste de la classe respire les vapeurs." },
        { k: 'D', v: 'acceptable', t: 'Tu fais rincer la main et tu reprends le TP après avoir épongé.',
          fb: "Le rinçage est le bon réflexe, mais il manque l'évacuation de la zone, la fiche de données de sécurité et l'alerte." }
      ],
      grille: {
        valeurs: 'Sécurité, protection de la santé.',
        cadre: "Fiches de données de sécurité des produits ; règles de sécurité de l'atelier ou du laboratoire ; " + SECOURS + ' ; ' + ACCIDENT + '.',
        immediat: 'Éloigner, aérer, rincer, alerter.',
        moyen: 'Déclaration d\'accident, analyse des causes, révision des consignes.',
        acteurs: 'Infirmier, DDFPT, assistant de prévention, chef d\'établissement.',
        prevention: 'EPI, stockage et étiquetage des produits, consignes rappelées avant chaque TP.'
      },
      scene: {
        decor: 'cuisine', type: 'interpellation', cible: 8, groupe: [7, 9, 2], ambiance: 'agitation', travail: false,
        intro: [{ qui: 'cible', txt: 'Ça me brûle la main !', t: 800 }, { qui: 7, txt: 'Ça pue !', t: 1900 }],
        repliques: {
          A: { p: 'Tout le monde recule ! Toi, la main sous l\'eau. J\'ouvre les fenêtres.', r: 'Ça va mieux...' },
          B: { p: 'Essuie avec du papier.', r: 'Ça brûle encore plus !' },
          C: { p: 'J\'ouvre une fenêtre, on continue.', r: 'J\'ai mal...' },
          D: { p: 'Rince-toi, puis on reprend.', r: 'Ça sent toujours fort...', qui: 7 }
        }
      }
    },

    {
      id: 'sort-sans-autorisation', cat: 'securite', titre: 'Un élève quitte la classe sans autorisation',
      tags: ['tous niveaux'], source: CREE,
      texte: "Après une remarque sur son travail, un élève se lève, claque la porte et quitte la salle sans autorisation.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu restes avec ta classe et tu fais prévenir immédiatement la vie scolaire (par téléphone ou par un délégué) en notant l'heure, puis tu rédiges un rapport et tu reprends la situation avec l'élève et le CPE.",
          fb: "L'élève qui sort reste sous la responsabilité de l'établissement : il faut que la vie scolaire le sache tout de suite. Toi, tu restes avec le reste de la classe." },
        { k: 'B', v: 'eviter', t: 'Tu cours après lui en laissant la classe.',
          fb: "Tu laisses toute la classe sans surveillance." },
        { k: 'C', v: 'eviter', t: 'Tu laisses faire, il reviendra quand il sera calmé.',
          fb: "Un élève hors de la salle sans que personne ne le sache peut se mettre en danger ou quitter l'établissement." },
        { k: 'D', v: 'acceptable', t: 'Tu préviens la vie scolaire à la fin de l\'heure.',
          fb: "Le signalement est fait, mais trop tard : l'alerte doit être immédiate." }
      ],
      grille: {
        valeurs: 'Sécurité, responsabilité.',
        cadre: SURV + ' ; règlement intérieur.',
        immediat: 'Alerte immédiate de la vie scolaire.',
        moyen: 'Rapport, entretien, famille, punition éventuelle.',
        acteurs: 'Vie scolaire, CPE, famille.',
        prevention: 'Repérer les élèves en tension et prévoir un « sas » de retour au calme avec la vie scolaire.'
      },
      scene: {
        decor: 'salle_classe', type: 'retard', groupe: [], ambiance: 'silence_tendu', travail: false, calmeSiEchec: true,
        intro: [{ qui: 8, txt: 'J\'en ai marre !', t: 600 }],
        repliques: {
          A: { p: 'Yanis, va prévenir la vie scolaire, vite.', r: 'J\'y vais.', qui: 2 },
          B: { p: 'Reviens ici !', r: 'Il est parti, on fait quoi ?', qui: 2 },
          C: { p: 'Il reviendra.', r: 'Il est sorti du lycée, je crois...', qui: 2 },
          D: { p: 'Je préviendrai à la fin de l\'heure.', r: 'OK.', qui: 2 }
        }
      }
    },

    // =============== SANTÉ ===============
    {
      id: 'mal-ventre-infirmerie', cat: 'sante', titre: 'Un élève a mal au ventre et demande l\'infirmerie',
      tags: ['tous niveaux'], source: CREE,
      texte: "En début de cours, un élève te dit qu'il a très mal au ventre et demande à aller à l'infirmerie. C'est la troisième fois ce mois-ci, toujours le même jour.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le laisses aller à l'infirmerie accompagné d'un camarade, avec un billet, et tu signales à l'infirmier et au professeur principal que cela se répète le même jour.",
          fb: "On ne refuse pas une plainte de santé. La répétition est une information utile : douleur réelle, stress, évitement d'un cours... L'équipe pourra en chercher la cause." },
        { k: 'B', v: 'eviter', t: 'Tu refuses : il fait semblant pour éviter ton cours.',
          fb: "Tu n'es pas en mesure d'évaluer sa douleur. Refuser peut être dangereux." },
        { k: 'C', v: 'eviter', t: 'Tu l\'envoies seul à l\'infirmerie.',
          fb: "Un élève qui dit avoir mal ne se déplace pas seul." },
        { k: 'D', v: 'acceptable', t: 'Tu le laisses partir accompagné, sans rien signaler.',
          fb: "La réponse immédiate est la bonne, mais la répétition mérite d'être signalée." }
      ],
      grille: {
        valeurs: 'Santé, bien-être, attention aux signaux répétés.',
        cadre: SURV + ' (déplacements accompagnés) ; organisation de l\'infirmerie de l\'établissement.',
        immediat: 'Infirmerie, accompagné.',
        moyen: 'Signalement de la répétition à l\'infirmier et au professeur principal.',
        acteurs: 'Infirmier, professeur principal, CPE.',
        prevention: 'Être attentif aux plaintes physiques récurrentes, parfois liées à l\'anxiété.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 7, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'J\'ai trop mal au ventre... je peux aller à l\'infirmerie ?', t: 900 }],
        repliques: {
          A: { p: 'Oui, Léo t\'accompagne. Voici ton billet.', r: 'Merci.' },
          B: { p: 'Non, tu fais semblant.', r: 'Mais j\'ai vraiment mal...' },
          C: { p: 'Vas-y.', r: 'Seul ?' },
          D: { p: 'Vas-y avec Léo.', r: 'Merci.' }
        }
      }
    },

    {
      id: 'malaise-classe', cat: 'sante', titre: 'Un élève fait un malaise en classe',
      tags: ['tous niveaux'], source: CREE,
      texte: "En plein cours, un élève s'effondre au sol. Il ne répond pas quand tu l'appelles, mais il respire.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais éloigner les élèves, tu fais prévenir l'infirmier et appeler le 15, tu places l'élève en position latérale de sécurité puisqu'il respire mais ne répond pas, et tu restes auprès de lui en surveillant sa respiration jusqu'à l'arrivée des secours.",
          fb: "Une personne inconsciente qui respire se met en position latérale de sécurité, et on alerte le 15. On ne lui donne rien à boire ni à manger." },
        { k: 'B', v: 'eviter', t: 'Tu lui donnes à boire pour le réveiller.',
          fb: "On ne donne jamais à boire à une personne inconsciente : risque d'étouffement." },
        { k: 'C', v: 'eviter', t: 'Tu le fais porter jusqu\'à l\'infirmerie par deux élèves.',
          fb: "On ne déplace pas une personne qui a fait un malaise : on fait venir les secours." },
        { k: 'D', v: 'acceptable', t: 'Tu envoies chercher l\'infirmier et tu attends sans toucher l\'élève.',
          fb: "Alerter est essentiel, mais une personne inconsciente sur le dos peut s'étouffer : la position latérale de sécurité et l'appel au 15 s'imposent." }
      ],
      grille: {
        valeurs: 'Protection de la vie, sang-froid.',
        cadre: SECOURS + " ; gestes de premiers secours (formation PSC1 recommandée) ; " + ACCIDENT + '.',
        immediat: 'Éloigner, alerter (infirmier, 15), position latérale de sécurité, surveillance.',
        moyen: 'Information de la famille par la direction, retour au calme de la classe.',
        acteurs: 'Infirmier, SAMU, chef d\'établissement, famille.',
        prevention: 'Se former aux gestes qui sauvent, connaître les PAI de ses classes.'
      },
      scene: {
        decor: 'salle_classe', type: 'malaise', cible: 9, groupe: [8, 10, 3], ambiance: 'silence_tendu', travail: false, calmeSiEchec: true,
        intro: [{ qui: 8, txt: 'Monsieur ! Il est tombé !', t: 700 }],
        repliques: {
          A: { p: 'Reculez. Inès, l\'infirmière ! Lucas, appelle le 15.', r: 'J\'y vais !', qui: 8 },
          B: { p: 'Donnez-moi une bouteille d\'eau.', r: 'Il avale pas...', qui: 8 },
          C: { p: 'Portez-le à l\'infirmerie.', r: 'Il est lourd...', qui: 10 },
          D: { p: 'Allez chercher l\'infirmière.', r: 'Il est toujours sur le dos...', qui: 10 }
        }
      }
    },

    {
      id: 'pai-allergie', cat: 'sante', titre: 'Un élève qui a un PAI présente des symptômes allergiques',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève qui a un PAI pour une allergie alimentaire grave dit qu'il se sent mal après avoir mangé un gâteau apporté par un camarade : ses lèvres gonflent et il a du mal à respirer.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu appliques immédiatement le protocole du PAI : trousse d'urgence, traitement prévu (dont l'injection d'adrénaline si elle est prescrite), appel au 15, et tu fais prévenir l'infirmier. Tu restes auprès de l'élève.",
          fb: "Gonflement et gêne respiratoire peuvent annoncer une réaction grave. Le PAI dit exactement quoi faire : il faut l'appliquer sans attendre et appeler le 15." },
        { k: 'B', v: 'eviter', t: 'Tu l\'envoies à l\'infirmerie avec un camarade.',
          fb: "Une réaction allergique peut s'aggraver en quelques minutes : le traitement prévu doit être donné sur place, immédiatement." },
        { k: 'C', v: 'eviter', t: 'Tu attends quelques minutes pour voir si ça passe.',
          fb: "Attendre peut être fatal en cas de réaction allergique grave." },
        { k: 'D', v: 'acceptable', t: 'Tu appelles l\'infirmier et tu attends son arrivée.',
          fb: "L'alerte est bonne, mais le PAI prévoit que tu agisses tout de suite, avec la trousse d'urgence et le 15." }
      ],
      grille: {
        valeurs: 'Protection de la vie, responsabilité.',
        cadre: PAI + ' ; ' + SECOURS + '.',
        immediat: 'Protocole du PAI, 15, infirmier.',
        moyen: 'Information de la famille, retour sur l\'origine (aliments partagés), rappel des règles.',
        acteurs: 'Infirmier, SAMU, médecin scolaire, chef d\'établissement, famille.',
        prevention: 'Connaître les PAI de ses élèves et l\'emplacement des trousses d\'urgence, encadrer le partage de nourriture.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 4, groupe: [3, 5], ambiance: 'silence_tendu', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'J\'ai du mal à respirer...', t: 800 }],
        repliques: {
          A: { p: 'La trousse PAI, vite ! Appelle le 15 !', r: 'Ça va un peu mieux...' },
          B: { p: 'Va à l\'infirmerie avec Léa.', r: 'J\'arrive plus à marcher...' },
          C: { p: 'Attendons, ça va passer.', r: 'Ça gonfle...' },
          D: { p: 'J\'appelle l\'infirmière.', r: 'Vite...' }
        }
      }
    },

    {
      id: 'hypoglycemie', cat: 'sante', titre: 'Un élève diabétique fait une hypoglycémie',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève diabétique, qui a un PAI, devient pâle, transpire et a du mal à se concentrer. Il te dit qu'il pense faire une hypoglycémie.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu appliques le PAI : tu lui fais prendre immédiatement le sucre prévu, tu le gardes en classe sous surveillance sans le laisser seul, tu fais prévenir l'infirmier ; s'il perd connaissance, rien par la bouche, position latérale de sécurité et 15.",
          fb: "En hypoglycémie, la prise de sucre est urgente et l'élève ne doit pas se déplacer seul. S'il perd connaissance, on ne donne plus rien par la bouche." },
        { k: 'B', v: 'eviter', t: 'Tu l\'envoies seul à l\'infirmerie prendre son sucre.',
          fb: "Il risque de faire un malaise en chemin, seul." },
        { k: 'C', v: 'eviter', t: 'Tu lui demandes d\'attendre la récréation pour manger.',
          fb: "L'hypoglycémie se traite immédiatement." },
        { k: 'D', v: 'acceptable', t: 'Tu lui fais prendre du sucre et tu reprends le cours sans prévenir personne.',
          fb: "Le geste est le bon, mais l'infirmier doit être informé pour la suite et le contrôle de la glycémie." }
      ],
      grille: {
        valeurs: 'Protection de la santé, inclusion des élèves malades chroniques.',
        cadre: PAI + ' ; ' + SECOURS + '.',
        immediat: 'Sucre, surveillance, infirmier.',
        moyen: 'Information de la famille, suivi par l\'infirmier.',
        acteurs: 'Infirmier, médecin scolaire, famille.',
        prevention: 'Connaître les PAI de ses classes ; laisser l\'élève manger en classe si besoin.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 6, groupe: [], ambiance: 'calme', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'Je crois que je fais une hypo...', t: 900 }],
        repliques: {
          A: { p: 'Prends ton sucre tout de suite. Je reste avec toi, on prévient l\'infirmière.', r: 'Merci... ça va mieux.' },
          B: { p: 'Va prendre ton sucre à l\'infirmerie.', r: 'J\'ai la tête qui tourne...' },
          C: { p: 'Tu mangeras à la récré.', r: 'Je me sens pas bien...' },
          D: { p: 'Prends ton sucre, on continue.', r: 'D\'accord.' }
        }
      }
    },

    {
      id: 'crise-epilepsie', cat: 'sante', titre: 'Un élève fait une crise d\'épilepsie',
      tags: ['tous niveaux'], source: CREE,
      texte: "En classe, un élève tombe au sol et se met à convulser. Les autres élèves sont paniqués.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu écartes les objets autour de lui et tu protèges sa tête, sans le retenir ni rien mettre dans sa bouche, tu notes l'heure du début, tu fais prévenir l'infirmier et appeler le 15 (ou tu suis le PAI s'il en a un), puis tu le mets en position latérale de sécurité quand les convulsions s'arrêtent.",
          fb: "On protège sans contraindre, on chronomètre et on alerte. Une crise qui dure plus de cinq minutes est une urgence absolue." },
        { k: 'B', v: 'eviter', t: 'Tu lui mets un objet entre les dents pour qu\'il ne se morde pas la langue.',
          fb: "Ce geste est dangereux : risque de blessure et d'étouffement. On ne met jamais rien dans la bouche." },
        { k: 'C', v: 'eviter', t: 'Tu le maintiens fermement pour arrêter les mouvements.',
          fb: "On ne retient pas une personne qui convulse : risque de blessures." },
        { k: 'D', v: 'acceptable', t: 'Tu fais éloigner les élèves et tu envoies chercher l\'infirmier.',
          fb: "C'est utile, mais il faut aussi protéger sa tête, noter l'heure et appeler le 15." }
      ],
      grille: {
        valeurs: 'Protection de la vie, sang-froid.',
        cadre: SECOURS + ' ; ' + PAI + ' (pour les élèves épileptiques connus).',
        immediat: 'Protéger, chronométrer, alerter, PLS après la crise.',
        moyen: 'Information de la famille, retour au calme et explication à la classe.',
        acteurs: 'Infirmier, SAMU, médecin scolaire, famille.',
        prevention: 'Connaître les PAI de ses classes.'
      },
      scene: {
        decor: 'salle_classe', type: 'malaise', cible: 3, groupe: [2, 4, 9], ambiance: 'silence_tendu', travail: false, calmeSiEchec: true,
        intro: [{ qui: 2, txt: 'Il convulse ! Faites quelque chose !', t: 700 }],
        repliques: {
          A: { p: 'On dégage l\'espace. Je protège sa tête. Appelez le 15 !', r: 'J\'appelle !', qui: 2 },
          B: { p: 'Passez-moi une règle pour sa bouche !', r: 'Ça va lui faire mal !', qui: 2 },
          C: { p: 'Aidez-moi à le tenir !', r: 'Il se débat trop !', qui: 4 },
          D: { p: 'Reculez. Allez chercher l\'infirmière.', r: 'J\'y vais !', qui: 4 }
        }
      }
    },

    {
      id: 'crise-angoisse', cat: 'sante', titre: 'Crise d\'angoisse juste avant une évaluation',
      tags: ['lycée'], source: CREE,
      texte: "Au moment de distribuer une évaluation, une élève se met à respirer très vite, tremble et dit qu'elle a l'impression d'étouffer.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu la rassures calmement, tu l'aides à ralentir sa respiration, tu la fais accompagner à l'infirmerie par une camarade, tu lui proposes de composer plus tard, puis tu en parles avec l'infirmier et le professeur principal.",
          fb: "Rassurer, apaiser, faire accompagner. Une évaluation peut être rattrapée. La répétition de ces crises justifie un suivi et peut-être des aménagements." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis de se calmer et de commencer, comme tout le monde.',
          fb: "Une crise d'angoisse ne se contrôle pas par la volonté. Insister l'aggrave." },
        { k: 'C', v: 'eviter', t: 'Tu lui mets zéro si elle ne compose pas.',
          fb: "Elle n'est pas en état de composer : cela pénalise un problème de santé." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'envoies à l\'infirmerie accompagnée, sans y revenir ensuite.',
          fb: "La prise en charge est bonne, mais il faut prévoir le rattrapage et signaler la situation." }
      ],
      grille: {
        valeurs: 'Bien-être, santé mentale, équité.',
        cadre: SURV + " ; possibilité d'aménagements (PAI, PAP selon la situation).",
        immediat: 'Apaiser, faire accompagner.',
        moyen: 'Rattrapage, échange avec l\'infirmier, le professeur principal et le psychologue de l\'Éducation nationale.',
        acteurs: 'Infirmier, psychologue de l\'Éducation nationale, professeur principal, famille.',
        prevention: 'Annoncer les évaluations, expliciter les attendus, réduire l\'anxiété liée à la note.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, groupe: [0, 2], ambiance: 'silence_tendu', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'J\'étouffe... j\'y arrive pas...', t: 900 }],
        repliques: {
          A: { p: 'Respire doucement avec moi. Léa t\'accompagne, tu composeras plus tard.', r: 'D\'accord... merci.' },
          B: { p: 'Calme-toi et commence.', r: 'Je peux pas...' },
          C: { p: 'Si tu ne composes pas, c\'est zéro.', r: '...' },
          D: { p: 'Va à l\'infirmerie avec Léa.', r: 'Et le contrôle ?' }
        }
      }
    },

    {
      id: 'retour-hospitalisation', cat: 'sante', titre: 'Retour d\'hospitalisation : l\'élève a besoin d\'aménagements',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève revient après une longue hospitalisation. Il se fatigue très vite, doit prendre un traitement et a manqué deux mois de cours. Sa famille demande ce qui est prévu.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu orientes la famille vers le chef d'établissement et le médecin scolaire pour mettre en place un PAI, tu participes avec l'équipe à l'adaptation de sa scolarité (rythme, rattrapage, évaluations), et tu veilles à son accueil en classe.",
          fb: "Le PAI organise la prise en compte de la maladie à l'école. L'équipe adapte ensuite le rythme et le rattrapage pour permettre à l'élève de reprendre sa scolarité." },
        { k: 'B', v: 'eviter', t: 'Tu lui demandes de rattraper tout seul avec les cours des camarades.',
          fb: "Il a besoin d'une organisation adaptée à son état de santé, pas d'une surcharge." },
        { k: 'C', v: 'acceptable', t: 'Tu adaptes de toi-même tes évaluations, sans en parler à l\'équipe.',
          fb: "La bienveillance est là, mais un cadre commun (PAI) protège l'élève dans toutes les matières." },
        { k: 'D', v: 'eviter', t: 'Tu conseilles à la famille d\'attendre qu\'il soit complètement rétabli.',
          fb: "L'école doit s'adapter : le retour en classe est souvent bénéfique s'il est bien organisé." }
      ],
      grille: {
        valeurs: 'Droit à l\'éducation, inclusion des élèves malades.',
        cadre: "Projet d'accueil individualisé (PAI) élaboré avec le médecin scolaire ; aménagements de la scolarité ; dispositifs d'assistance pédagogique à domicile en cas d'absences longues.",
        immediat: 'Orienter vers le PAI.',
        moyen: 'Plan de rattrapage, aménagements des évaluations, suivi.',
        acteurs: 'Médecin scolaire, infirmier, chef d\'établissement, professeur principal, famille.',
        prevention: 'Garder le lien avec l\'élève pendant son absence.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Qu\'est-ce qui est prévu pour mon fils ?', t: 700 }],
        repliques: {
          A: { p: 'On va mettre en place un PAI avec le médecin scolaire et adapter son rythme.', r: 'Merci, ça me rassure.', qui: 'visiteur' },
          B: { p: 'Il rattrapera avec les cours des autres.', r: 'Il est épuisé, vous savez.', qui: 'visiteur' },
          C: { p: 'J\'adapterai mes contrôles.', r: 'Et dans les autres matières ?', qui: 'visiteur' },
          D: { p: 'Attendez qu\'il soit guéri.', r: 'Mais ça peut durer des mois...', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'maladie-contagieuse', cat: 'sante', titre: 'Une maladie contagieuse circule dans la classe',
      tags: ['tous niveaux'], source: NICE25,
      texte: "Une famille t'informe que son enfant a une maladie contagieuse. D'autres parents, qui l'ont appris, t'écrivent pour savoir qui est malade et si leurs enfants risquent quelque chose.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu transmets l'information à l'infirmier et au chef d'établissement, sans révéler l'identité de l'élève aux autres familles ; c'est l'équipe de santé, avec les autorités sanitaires si besoin, qui décide des mesures et de l'information à donner.",
          fb: "Les informations de santé sont confidentielles. Les mesures (information des familles, éviction éventuelle) relèvent du médecin scolaire et des autorités sanitaires, pas de l'enseignant." },
        { k: 'B', v: 'eviter', t: 'Tu réponds aux parents en donnant le nom de l\'élève malade.',
          fb: "Tu violes le secret qui protège la santé de l'élève et tu l'exposes à la stigmatisation." },
        { k: 'C', v: 'eviter', t: 'Tu demandes à l\'élève de rester chez lui jusqu\'à nouvel ordre.',
          fb: "Ce n'est pas à toi de décider d'une éviction : c'est une décision médicale et administrative." },
        { k: 'D', v: 'acceptable', t: 'Tu ne réponds à personne.',
          fb: "Tu préserves la confidentialité, mais l'équipe de santé doit être informée pour agir." }
      ],
      grille: {
        valeurs: 'Santé publique, confidentialité, non-stigmatisation.',
        cadre: "Secret et confidentialité des informations de santé ; mesures décidées par le médecin scolaire et les autorités sanitaires.",
        immediat: 'Transmettre à l\'infirmier et à la direction.',
        moyen: 'Information des familles par l\'établissement si besoin, sans identifier l\'élève.',
        acteurs: 'Infirmier, médecin scolaire, chef d\'établissement, autorités sanitaires.',
        prevention: 'Gestes d\'hygiène en classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Qui est malade ? Mon fils risque quelque chose ?', t: 700 }],
        repliques: {
          A: { p: 'L\'infirmière et la direction s\'en occupent, elles vous informeront.', r: 'D\'accord, merci.', qui: 'visiteur' },
          B: { p: 'C\'est le petit Martin.', r: 'Je vais prévenir les autres parents !', qui: 'visiteur' },
          C: { p: 'Je lui demande de rester chez lui.', r: 'Vous pouvez faire ça ?', qui: 'visiteur' },
          D: { p: '...', r: 'Personne ne nous répond !', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'malaise-faim', cat: 'sante', titre: 'Un élève fait un malaise parce qu\'il n\'a pas mangé',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève a un léger malaise en fin de matinée. Il t'avoue qu'il n'a rien mangé depuis la veille et qu'il ne mange pas à la cantine parce que « c'est trop cher ».",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le fais accompagner à l'infirmerie, puis tu informes discrètement l'assistant social et le CPE, qui pourront mobiliser les aides (fonds social pour la cantine) en lien avec la famille.",
          fb: "D'abord la santé, ensuite la cause. Le fonds social peut prendre en charge tout ou partie de la restauration : encore faut-il que l'équipe le sache." },
        { k: 'B', v: 'eviter', t: 'Tu lui donnes un goûter et tu reprends le cours.',
          fb: "Le geste dépanne, mais la cause reste entière et se reproduira." },
        { k: 'C', v: 'eviter', t: 'Tu lui dis devant la classe qu\'il doit demander une bourse.',
          fb: "Tu exposes publiquement une difficulté sociale." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'envoies à l\'infirmerie accompagné, sans évoquer la question de la cantine.',
          fb: "La santé est prise en compte, mais l'information sociale ne remonte pas." }
      ],
      grille: {
        valeurs: 'Santé, solidarité, discrétion.',
        cadre: 'Fonds sociaux (collégien, lycéen, cantine) ; bourses ; ' + SURV + '.',
        immediat: 'Infirmerie, accompagné.',
        moyen: 'Assistant social, aides financières, suivi discret.',
        acteurs: 'Infirmier, assistant social, CPE, gestionnaire, famille.',
        prevention: 'Faire connaître les aides sociales aux familles.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 11, groupe: [], ambiance: 'calme', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'J\'ai la tête qui tourne... j\'ai rien mangé.', t: 900 }],
        repliques: {
          A: { p: 'Infirmerie avec Mehdi. Et on va voir ce qu\'on peut faire pour la cantine.', r: 'Merci...' },
          B: { p: 'Tiens, un gâteau.', r: 'Merci...' },
          C: { p: 'Tu n\'as qu\'à demander une bourse !', r: '...' },
          D: { p: 'Va à l\'infirmerie avec Mehdi.', r: 'D\'accord.' }
        }
      }
    },

    {
      id: 'saignement-nez', cat: 'sante', titre: 'Un élève saigne abondamment du nez pendant un contrôle',
      tags: ['tous niveaux'], source: CREE,
      texte: "Pendant un contrôle, un élève se met à saigner abondamment du nez. Il panique un peu et tache sa copie.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le fais asseoir, tête penchée en avant, en lui faisant comprimer la narine qui saigne pendant une dizaine de minutes, tu le fais accompagner à l'infirmerie et tu lui laisses le temps de finir son contrôle plus tard.",
          fb: "La tête se penche en avant, pas en arrière, et on comprime. Le contrôle peut être terminé ou rattrapé ensuite." },
        { k: 'B', v: 'eviter', t: 'Tu lui fais pencher la tête en arrière.',
          fb: "C'est une erreur courante : le sang coule dans la gorge, ce qui peut faire vomir ou gêner la respiration." },
        { k: 'C', v: 'eviter', t: 'Tu lui demandes de finir rapidement son contrôle avant d\'aller à l\'infirmerie.',
          fb: "La santé passe avant l'évaluation." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'envoies à l\'infirmerie accompagné, et sa copie est ramassée telle quelle.',
          fb: "La prise en charge est bonne, mais il faut lui permettre de finir son contrôle." }
      ],
      grille: {
        valeurs: 'Santé, équité.',
        cadre: 'Gestes de premiers secours ; ' + SURV + '.',
        immediat: 'Tête en avant, compression, accompagnement.',
        moyen: 'Temps compensé ou rattrapage ; signalement si les saignements se répètent.',
        acteurs: 'Infirmier.',
        prevention: 'Mouchoirs à disposition, connaître les gestes simples.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 5, groupe: [4], ambiance: 'calme', calmeSiEchec: true, travail: false,
        intro: [{ qui: 'cible', txt: 'Je saigne du nez !', t: 800 }],
        repliques: {
          A: { p: 'Tête en avant, appuie là. Tu finiras ton contrôle après.', r: 'D\'accord, merci.' },
          B: { p: 'Penche la tête en arrière.', r: 'Ça coule dans ma gorge...' },
          C: { p: 'Finis vite, puis tu iras.', r: 'Ma copie est pleine de sang...' },
          D: { p: 'Infirmerie, je ramasse ta copie.', r: 'Mais j\'avais pas fini...' }
        }
      }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
