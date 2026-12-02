// Lot 2 : « Difficultés d'apprentissage et motivation » et « Valeurs de la République et laïcité ».
// Cadre réglementaire vérifié dans docs/veille-reglementaire.md (décembre 2026).

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const PAGE5 = "devenirenseignant.gouv.fr : épreuve d'entretien des concours à bac + 5, exemples de mises en situation";
  const BAC3 = "devenirenseignant.gouv.fr : exemples de questions pour l'épreuve d'entretien (concours à bac + 3)";
  const DOC25 = 'Rapport du jury CAPES externe de documentation, session 2025';
  const SVT25 = 'Rapport du jury CAPES externe de SVT, session 2025';
  const HR25 = 'Rapport du jury CAPLP hôtellerie-restauration, session 2025';
  const NICE25 = 'Rapport du jury CRPE, académie de Nice, session 2025 (situation adaptée au second degré)';
  const REF = "Référentiel des compétences professionnelles des métiers du professorat et de l'éducation (arrêté du 1er juillet 2013)";
  const CHARTE12 = "Charte de la laïcité à l'École (article 12 : aucun élève ne peut invoquer une conviction religieuse ou politique pour contester à un enseignant le droit de traiter une question au programme)";
  const ASSID = "obligation d'assiduité des élèves (article L511-1 du Code de l'éducation)";
  const VADE = "vademecum « La laïcité à l'école » (mis à jour en 2024)";
  const NEUTRE = 'obligation de neutralité des agents publics (Code général de la fonction publique)';

  const lot = [

    // =============== DIFFICULTÉS D'APPRENTISSAGE ET MOTIVATION ===============
    {
      id: 'comprends-rien', cat: 'apprentissage', titre: '« Je comprends rien » : l\'élève refuse de continuer',
      tags: ['tous niveaux'], source: CREE,
      texte: "Pendant un exercice, un élève repousse sa feuille : « De toute façon je comprends rien, ça sert à rien que j'essaie. » Il croise les bras.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu t'approches, tu lui demandes ce qu'il a déjà compris, tu découpes l'exercice en une première étape à sa portée et tu reviens vérifier quelques minutes plus tard.",
          fb: "Le découragement se combat par une réussite rapide et visible. Partir de ce qu'il sait déjà lui montre qu'il n'est pas « nul »." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis que s\'il écoutait mieux, il comprendrait.',
          fb: "Le reproche renforce son sentiment d'échec et ne lui donne aucun moyen d'avancer." },
        { k: 'C', v: 'acceptable', t: 'Tu lui donnes directement la correction pour qu\'il puisse avancer.',
          fb: "Il pourra recopier, mais il n'aura rien appris. L'aide doit le faire réfléchir, pas réfléchir à sa place." },
        { k: 'D', v: 'eviter', t: 'Tu le laisses tranquille : il n\'a pas envie aujourd\'hui.',
          fb: "Laisser un élève décrocher pendant le cours, c'est accepter qu'il perde pied un peu plus." }
      ],
      grille: {
        valeurs: "Droit de chacun à la réussite, éducabilité de tous les élèves.",
        cadre: REF + " (prendre en compte la diversité des élèves).",
        immediat: 'Aide individuelle courte, première étape réussie.',
        moyen: 'Repérer les difficultés récurrentes, proposer une aide (accompagnement personnalisé, PPRE si besoin), en parler au professeur principal.',
        acteurs: 'Professeur principal, équipe pédagogique, famille.',
        prevention: 'Différencier les supports, prévoir des aides graduées (coups de pouce).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 9, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'De toute façon je comprends rien.', t: 900 }],
        repliques: {
          A: { p: 'Montre-moi ce que tu as compris. On commence par ça.', r: 'Ah... ça, je sais faire.' },
          B: { p: 'Si tu écoutais, tu comprendrais.', r: 'Voilà, je suis nul.' },
          C: { p: 'Tiens, voilà la correction.', r: 'Je recopie alors.' },
          D: { p: 'Bon, repose-toi.', r: '...' }
        }
      }
    },

    {
      id: 'fini-trop-vite', cat: 'apprentissage', titre: 'Un élève a fini en cinq minutes et perturbe',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève a terminé l'exercice prévu pour vingt minutes en cinq minutes, sans erreur. Il commence à discuter avec ses voisins et à les déconcentrer.",
      choix: [
        { k: 'A', v: 'pertinent', t: 'Tu lui proposes une tâche d\'approfondissement préparée à l\'avance (problème plus complexe, défi, explication à rédiger pour un camarade).',
          fb: "Un élève rapide a lui aussi droit à des apprentissages. Une tâche plus exigeante le stimule et règle le problème de perturbation." },
        { k: 'B', v: 'eviter', t: 'Tu lui demandes d\'attendre en silence que les autres finissent.',
          fb: "S'ennuyer vingt minutes n'apprend rien et finit presque toujours par des bavardages." },
        { k: 'C', v: 'acceptable', t: 'Tu lui demandes d\'aider un camarade en difficulté.',
          fb: "Expliquer à un autre est formateur, à condition d'être cadré : il ne doit pas faire à la place, et cela ne doit pas devenir systématique." },
        { k: 'D', v: 'eviter', t: 'Tu lui donnes le même exercice en plus long.',
          fb: "Plus de la même chose, c'est une punition déguisée : l'élève apprend surtout à ne pas finir trop vite." }
      ],
      grille: {
        valeurs: 'Droit de chaque élève à progresser, y compris les plus rapides.',
        cadre: REF + ' (différencier, prendre en compte la diversité des élèves).',
        immediat: 'Tâche d\'approfondissement.',
        moyen: 'Prévoir des parcours différenciés ; échanger avec l\'équipe si l\'élève s\'ennuie souvent.',
        acteurs: 'Équipe pédagogique, professeur principal.',
        prevention: 'Toujours préparer un prolongement pour les élèves rapides.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 3, groupe: [2, 4], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'J\'ai fini ! Je fais quoi maintenant ?', t: 900 }],
        repliques: {
          A: { p: 'Voici un défi plus difficile pour toi.', r: 'Ah, enfin un truc dur !' },
          B: { p: 'Attends en silence.', r: 'Je m\'ennuie...' },
          C: { p: 'Tu peux aider Léa, sans faire à sa place ?', r: 'OK, je lui explique.' },
          D: { p: 'Refais-en dix comme ça.', r: 'Sérieux ?' }
        }
      }
    },

    {
      id: 'retour-absence', cat: 'apprentissage', titre: 'Retour en classe après trois semaines d\'absence',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève revient après trois semaines d'absence. Il a manqué tout un chapitre et le contrôle a lieu la semaine prochaine. Il te dit qu'il est perdu.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends quelques minutes pour faire le point avec lui, tu lui donnes l'essentiel du chapitre et un plan de rattrapage réaliste, tu adaptes si besoin la date ou le contenu du contrôle et tu vérifies avec le CPE le motif de l'absence.",
          fb: "L'élève a besoin d'un chemin clair pour rattraper, et l'équipe doit savoir pourquoi il a été absent aussi longtemps." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis de récupérer les cours d\'un camarade et de se débrouiller.',
          fb: "Des notes recopiées sans explication ne suffisent pas, et l'élève risque d'échouer au contrôle et de décrocher." },
        { k: 'C', v: 'acceptable', t: 'Tu le dispenses du contrôle.',
          fb: "Cela évite un échec immédiat, mais le chapitre reste non acquis. Mieux vaut décaler ou adapter, puis évaluer." },
        { k: 'D', v: 'eviter', t: 'Tu maintiens le contrôle à l\'identique : il connaissait la date.',
          fb: "Évaluer un élève sur ce qu'il n'a pas pu apprendre ne mesure rien et le décourage." }
      ],
      grille: {
        valeurs: 'Égalité des chances, continuité des apprentissages.',
        cadre: ASSID + ' ; suivi des absences par la vie scolaire.',
        immediat: 'Point individuel, plan de rattrapage.',
        moyen: 'Suivi des progrès ; information du professeur principal et du CPE ; si l\'absence révèle une difficulté, mobilisation de l\'équipe.',
        acteurs: 'CPE, professeur principal, infirmier ou assistant social selon le motif, famille.',
        prevention: 'Rendre les cours accessibles sur l\'ENT pour faciliter le rattrapage.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 6, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Je suis perdu, j\'ai tout raté.', t: 900 }],
        repliques: {
          A: { p: 'On fait un plan de rattrapage ensemble.', r: 'Merci, ça me rassure.' },
          B: { p: 'Prends les cours de quelqu\'un.', r: 'D\'accord...' },
          C: { p: 'Tu es dispensé du contrôle.', r: 'Mais je vais rien savoir...' },
          D: { p: 'Le contrôle reste le même.', r: 'Je vais me planter.' }
        }
      }
    },

    {
      id: 'pas-avenir', cat: 'apprentissage', titre: '« J\'ai pas d\'avenir, je suis nul à l\'école »',
      tags: ['collège', 'lycée pro'], source: DOC25,
      texte: "Lors d'une séance de découverte des métiers, un élève refuse de faire la recherche demandée : « Ça sert à rien, j'ai pas d'avenir, je suis nul à l'école. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends le temps de l'écouter, tu l'aides à repérer ce qu'il aime et ce qu'il sait faire, tu lui proposes de commencer par un métier lié à ses centres d'intérêt et tu suggères un rendez-vous avec le psychologue de l'Éducation nationale.",
          fb: "Derrière ce refus, il y a une image de soi abîmée. Partir de ses goûts et de ses réussites, et l'orienter vers le psychologue de l'Éducation nationale, ouvre des perspectives." },
        { k: 'B', v: 'eviter', t: 'Tu lui réponds qu\'avec cette attitude, effectivement, il n\'ira pas loin.',
          fb: "Tu confirmes sa croyance la plus négative. C'est exactement l'inverse de ce dont il a besoin." },
        { k: 'C', v: 'acceptable', t: 'Tu le rassures en lui disant que tout le monde peut réussir, puis tu passes à un autre élève.',
          fb: "L'intention est bonne, mais une phrase générale ne suffit pas : il a besoin d'un accompagnement concret." },
        { k: 'D', v: 'eviter', t: 'Tu choisis un métier à sa place pour qu\'il fasse quand même l\'exercice.',
          fb: "L'exercice sera fait, mais l'élève n'est pas acteur de son orientation, qui est précisément l'enjeu." }
      ],
      grille: {
        valeurs: "Éducabilité, égalité des chances, droit au conseil en orientation.",
        cadre: REF + " (accompagner les élèves dans leur parcours de formation) ; parcours Avenir et accompagnement à l'orientation.",
        immediat: 'Écoute, valorisation, première recherche liée à ses goûts.',
        moyen: 'Rendez-vous avec le psychologue de l\'Éducation nationale, échange avec le professeur principal.',
        acteurs: 'Psychologue de l\'Éducation nationale, professeur principal, CPE, famille.',
        prevention: 'Valoriser régulièrement les réussites, y compris hors des disciplines scolaires.'
      },
      scene: {
        decor: 'salle_info', prof: { x: 100, y: 82, f: 'back' }, type: 'interpellation', cible: 9, seRetourne: true, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'J\'ai pas d\'avenir, je suis nul.', t: 900 }],
        repliques: {
          A: { p: 'Qu\'est-ce que tu aimes faire, en dehors des cours ?', r: 'Ben... réparer des scooters.' },
          B: { p: 'Avec cette attitude, c\'est sûr.', r: '...' },
          C: { p: 'Tout le monde peut réussir, tu sais.', r: 'Ouais, c\'est ce qu\'on dit.' },
          D: { p: 'Fais boulanger, c\'est bien.', r: 'Si vous voulez.' }
        }
      }
    },

    {
      id: 'oeuvre-pas-pour-moi', cat: 'apprentissage', titre: 'Une œuvre classique « n\'est pas pour lui »',
      tags: ['lycée', 'éducation prioritaire'], source: BAC3,
      texte: "Tu présentes une tragédie du XVIIe siècle. Un élève lance : « Ça, c'est pas pour des gens comme nous. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends la remarque au sérieux, tu montres ce que l'œuvre dit de situations qu'ils connaissent (conflits de loyauté, honneur, amour impossible) et tu leur donnes un accès actif à l'œuvre (lecture jouée, mise en voix).",
          fb: "La culture commune appartient à tous. Faire le lien avec leur expérience et les rendre acteurs casse l'idée qu'elle serait réservée à d'autres." },
        { k: 'B', v: 'eviter', t: 'Tu changes d\'œuvre pour quelque chose de plus proche d\'eux.',
          fb: "Renoncer, c'est confirmer qu'elle n'est « pas pour eux ». L'école doit justement leur ouvrir cet accès." },
        { k: 'C', v: 'eviter', t: 'Tu réponds que c\'est au programme, point.',
          fb: "C'est vrai, mais cela ne répond pas au sentiment d'exclusion exprimé par l'élève." },
        { k: 'D', v: 'acceptable', t: 'Tu lui dis qu\'il se trompe et que tout le monde peut aimer les classiques.',
          fb: "Le message est juste, mais sans démarche concrète pour rendre l'œuvre accessible, il reste une affirmation." }
      ],
      grille: {
        valeurs: 'Égalité, accès de tous à la culture commune, lutte contre l\'autocensure sociale.',
        cadre: REF + ' (faire partager les valeurs de la République ; prendre en compte la diversité des élèves).',
        immediat: 'Écouter, relier l\'œuvre à leur expérience.',
        moyen: 'Démarches actives (lecture théâtralisée, sortie au théâtre, projet).',
        acteurs: 'Professeur documentaliste, partenaires culturels.',
        prevention: 'Expliciter les attendus et le sens des œuvres étudiées.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 10, groupe: [9, 11], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'C\'est pas pour des gens comme nous, ça.', t: 900 }],
        repliques: {
          A: { p: 'Choisir entre sa famille et son amour, ça ne vous parle pas ?', r: 'Ah si, ça me parle.' },
          B: { p: 'Bon, on va lire autre chose.', r: 'Vous voyez, c\'était pas pour nous.' },
          C: { p: 'C\'est au programme, point.', r: 'Pfff.' },
          D: { p: 'Tu te trompes, c\'est pour tout le monde.', r: 'Si vous le dites...' }
        }
      }
    },

    {
      id: 'copies-identiques', cat: 'apprentissage', titre: 'Deux copies identiques à une évaluation',
      tags: ['tous niveaux'], source: CREE,
      texte: "En corrigeant une évaluation, tu trouves deux copies presque identiques, jusqu'aux mêmes erreurs. Les deux élèves étaient assis côte à côte.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu reçois les deux élèves séparément pour comprendre ce qui s'est passé, tu leur fais refaire une évaluation équivalente et tu appliques la punition prévue par le règlement intérieur en cas de fraude.",
          fb: "Tu établis les faits avant de décider, tu évalues le vrai niveau de chacun et la fraude reçoit une réponse éducative, sans confondre note et punition." },
        { k: 'B', v: 'eviter', t: 'Tu mets zéro aux deux sans leur en parler.',
          fb: "Tu ne sais pas qui a copié sur qui, et la note ne doit pas servir de punition. Un échange préalable est indispensable." },
        { k: 'C', v: 'acceptable', t: 'Tu divises la note en deux entre les deux élèves.',
          fb: "La solution paraît équitable, mais elle ne mesure le niveau d'aucun des deux et ne traite pas la fraude." },
        { k: 'D', v: 'eviter', t: 'Tu ne dis rien et tu notes normalement.',
          fb: "La fraude passe sans réponse et les autres élèves, qui ont travaillé seuls, sont lésés." }
      ],
      grille: {
        valeurs: 'Honnêteté, équité entre élèves.',
        cadre: "Punitions individualisées et indépendantes des résultats scolaires (circulaire du 27 mai 2014) ; règlement intérieur.",
        immediat: 'Entretiens séparés, établissement des faits.',
        moyen: 'Nouvelle évaluation, punition éventuelle, information des familles.',
        acteurs: 'CPE, professeur principal, familles.',
        prevention: 'Organiser la salle pendant les évaluations (places, sujets différents).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 3, cible2: 4, groupe: [], ambiance: 'calme', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'prof', txt: 'Vos deux copies sont identiques...', t: 300 }, { qui: 'cible', txt: 'C\'est lui qui a copié !', t: 2000 }],
        repliques: {
          A: { p: 'Je vous reçois chacun votre tour, puis vous referez l\'évaluation.', r: 'D\'accord...' },
          B: { p: 'Zéro pour les deux.', r: 'Mais moi j\'ai rien fait !', qui: 'cible' },
          C: { p: 'Je divise la note en deux.', r: 'C\'est pas juste pour moi.', qui: 'cible2' },
          D: { p: '...', r: 'Ouf, il a rien vu.', qui: 'cible2' }
        }
      }
    },

    {
      id: 'devoir-ia', cat: 'apprentissage', titre: 'Un devoir manifestement rédigé par une IA',
      tags: ['lycée'], source: CREE,
      texte: "Un élève habituellement en difficulté à l'écrit rend un devoir maison parfaitement rédigé, au vocabulaire très soutenu et dans un style qui ne lui ressemble pas. Tu soupçonnes l'usage d'une IA générative.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'invites à t'expliquer oralement sa démarche et quelques passages de son devoir, sans l'accuser, puis tu tires les conséquences de ce que tu constates en appliquant les règles d'usage de l'IA fixées par l'établissement ou par toi en début d'année.",
          fb: "Un soupçon n'est pas une preuve. L'échange oral permet de vérifier ce qu'il maîtrise vraiment et d'en faire un moment d'apprentissage sur l'usage de l'IA." },
        { k: 'B', v: 'eviter', t: 'Tu mets zéro en écrivant « fait par une IA ».',
          fb: "Sans échange ni preuve, tu risques de sanctionner à tort, et la note ne doit pas servir de punition." },
        { k: 'C', v: 'eviter', t: 'Tu notes normalement : tu ne peux rien prouver.',
          fb: "Ne rien faire laisse l'élève sans retour sur ses vraies compétences et ne l'aide pas à utiliser ces outils correctement." },
        { k: 'D', v: 'acceptable', t: 'Tu ne notes pas ce devoir et tu donnes désormais tous les devoirs en classe.',
          fb: "Adapter les modalités d'évaluation est une piste utile, mais il manque l'échange avec l'élève sur ce qui s'est passé." }
      ],
      grille: {
        valeurs: 'Honnêteté intellectuelle, esprit critique face aux outils numériques.',
        cadre: "Punitions indépendantes des résultats scolaires (circulaire du 27 mai 2014) ; règles d'usage du numérique de l'établissement ; éducation aux médias et à l'information.",
        immediat: 'Entretien oral, sans accusation.',
        moyen: 'Définir clairement ce qui est autorisé ou non avec l\'IA, l\'expliquer à la classe.',
        acteurs: 'Équipe pédagogique, professeur documentaliste, référent numérique.',
        prevention: 'Annoncer les règles d\'usage de l\'IA en début d\'année et concevoir des évaluations qui montrent la démarche.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 7, groupe: [], ambiance: 'calme', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'prof', txt: 'Ton devoir est très différent d\'habitude...', t: 300 }, { qui: 'cible', txt: 'J\'ai beaucoup travaillé !', t: 2200 }],
        repliques: {
          A: { p: 'Super. Explique-moi ce paragraphe avec tes mots.', r: 'Euh... en fait j\'ai utilisé une IA.' },
          B: { p: 'Zéro. C\'est une IA qui l\'a fait.', r: 'Vous pouvez pas le prouver !' },
          C: { p: 'Très bien, 17.', r: 'Merci !' },
          D: { p: 'Désormais, tous les devoirs se feront en classe.', r: 'C\'est à cause de moi ?' }
        }
      }
    },

    {
      id: 'classe-heterogene', cat: 'apprentissage', titre: 'Trois niveaux très différents dans la même classe',
      tags: ['lycée pro', 'tous niveaux'], source: CREE,
      texte: "Dans ta classe, un tiers des élèves maîtrisent déjà la notion, un tiers sont dans la moyenne et un tiers ont de grosses lacunes sur les bases. Ton cours « pour tous » ennuie les uns et perd les autres.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu organises la séance autour d'un même objectif avec des tâches graduées (niveaux de difficulté, aides à disposition, prolongements), et tu circules pour accompagner en priorité ceux qui en ont besoin.",
          fb: "La différenciation garde un objectif commun tout en adaptant le chemin : chacun travaille à son niveau sans que la classe se fragmente." },
        { k: 'B', v: 'eviter', t: 'Tu fais cours pour le niveau moyen : on ne peut pas satisfaire tout le monde.',
          fb: "Un tiers s'ennuie et un tiers décroche : c'est précisément la situation de départ." },
        { k: 'C', v: 'acceptable', t: 'Tu crées des groupes de niveau fixes pour toute l\'année.',
          fb: "Des groupes ponctuels selon les besoins sont utiles, mais des groupes figés enferment les élèves dans une étiquette." },
        { k: 'D', v: 'eviter', t: 'Tu avances au rythme des meilleurs pour boucler le programme.',
          fb: "Le programme est « fait », mais une grande partie de la classe ne l'a pas appris." }
      ],
      grille: {
        valeurs: 'Égalité des chances, exigence pour tous.',
        cadre: REF + ' (prendre en compte la diversité des élèves ; évaluer les progrès).',
        immediat: 'Tâches graduées autour d\'un objectif commun.',
        moyen: 'Évaluation diagnostique, groupes de besoin ponctuels, aides ciblées.',
        acteurs: 'Équipe pédagogique, professeur principal.',
        prevention: 'Diagnostic en début de séquence pour connaître les besoins.'
      },
      scene: {
        decor: 'salle_classe', type: 'confusion', cible: 10, groupe: [6, 7, 10, 11], ambiance: 'bavardage',
        intro: [{ qui: 1, txt: 'On l\'a déjà fait l\'an dernier...', t: 800 }, { qui: 'cible', txt: 'Moi je suis perdu.', t: 2200 }],
        repliques: {
          A: { p: 'Trois parcours : choisissez votre niveau, j\'aide au fond.', r: 'Ah, je peux commencer simple.' },
          B: { p: 'Je fais pour la moyenne.', r: 'Toujours perdu.' },
          C: { p: 'Groupe des forts, groupe des faibles.', r: 'Super, on est les nuls...' },
          D: { p: 'On accélère, le programme est long.', r: 'Attendez !' }
        }
      }
    },

    {
      id: 'eleve-allophone', cat: 'apprentissage', titre: 'Un élève allophone arrivé récemment',
      tags: ['tous niveaux'], source: CREE,
      texte: "Un élève arrivé en France il y a deux mois rejoint ta classe. Il parle très peu français et reste silencieux, sans pouvoir suivre le cours.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends contact avec le dispositif d'accueil des élèves allophones de l'établissement (UPE2A) ou le CASNAV, tu adaptes tes supports (images, vocabulaire clé, consignes simplifiées) et tu l'associes à un camarade bienveillant.",
          fb: "L'élève a droit à une scolarité adaptée. Les dispositifs spécialisés et des supports accessibles lui permettent d'apprendre le français tout en suivant les disciplines." },
        { k: 'B', v: 'eviter', t: 'Tu attends qu\'il parle mieux français pour vraiment l\'intégrer au cours.',
          fb: "Attendre, c'est le laisser des mois sans apprentissage. Il apprend aussi le français grâce aux cours." },
        { k: 'C', v: 'acceptable', t: 'Tu lui traduis tout avec un traducteur automatique.',
          fb: "La traduction aide ponctuellement, mais elle ne remplace ni les dispositifs spécialisés ni l'apprentissage progressif du français." },
        { k: 'D', v: 'eviter', t: 'Tu le laisses dessiner au fond pour qu\'il ne s\'ennuie pas.',
          fb: "Il est présent sans être élève. C'est une forme d'exclusion silencieuse." }
      ],
      grille: {
        valeurs: 'Droit à l\'éducation pour tous, inclusion, égalité.',
        cadre: "Droit à l'éducation de tout enfant présent sur le territoire ; dispositifs d'accueil des élèves allophones (UPE2A, CASNAV).",
        immediat: 'Supports adaptés, binôme bienveillant.',
        moyen: 'Coordination avec l\'enseignant UPE2A et le CASNAV, évaluation des acquis dans sa langue si possible.',
        acteurs: 'Enseignant UPE2A, CASNAV, professeur principal, CPE, famille (avec interprète si besoin).',
        prevention: 'Préparer l\'accueil des élèves nouvellement arrivés en équipe.'
      },
      scene: {
        decor: 'salle_classe', type: 'confusion', cible: 5, groupe: [5], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 4, txt: 'Il comprend pas, m\'sieur.', t: 1000 }],
        repliques: {
          A: { p: 'Voici une fiche avec des images. Mehdi va t\'aider.', r: 'Merci !' },
          B: { p: 'On verra quand il parlera mieux.', r: '...' },
          C: { p: 'Je te traduis avec le téléphone.', r: 'Un peu... merci.' },
          D: { p: 'Tu peux dessiner en attendant.', r: '...' }
        }
      }
    },

    {
      id: 'decrochage', cat: 'apprentissage', titre: 'Un élève ne vient presque plus en cours',
      tags: ['lycée pro'], source: CREE,
      texte: "Depuis plusieurs semaines, un élève de 17 ans manque la plupart de tes cours. Quand il vient, il ne fait rien. Un camarade te glisse : « Il dit qu'il va arrêter le lycée. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu en parles rapidement au CPE et au professeur principal pour que la situation soit étudiée en équipe (groupe de prévention du décrochage), et tu prends le temps d'un échange avec l'élève lors de sa prochaine présence.",
          fb: "Le décrochage se prévient tôt et à plusieurs. L'équipe dispose de dispositifs, et ton échange avec l'élève peut compter." },
        { k: 'B', v: 'eviter', t: 'Tu respectes son choix : il est presque majeur.',
          fb: "Jusqu'à 18 ans, les jeunes sont soumis à une obligation de formation. Et un décrochage n'est pas toujours un vrai choix." },
        { k: 'C', v: 'acceptable', t: 'Tu lui fais part de ton inquiétude quand il revient, sans prévenir l\'équipe.',
          fb: "L'échange est précieux, mais seule l'équipe peut mobiliser les dispositifs adaptés." },
        { k: 'D', v: 'eviter', t: 'Tu signales ses absences à la vie scolaire et tu t\'arrêtes là.',
          fb: "Signaler est indispensable, mais ici il faut aussi alerter sur le risque de décrochage." }
      ],
      grille: {
        valeurs: 'Droit à l\'éducation et à la qualification, égalité des chances.',
        cadre: ASSID + ' ; obligation de formation des jeunes de 16 à 18 ans ; groupe de prévention du décrochage scolaire (GPDS).',
        immediat: 'Alerte de l\'équipe.',
        moyen: 'Étude de la situation en GPDS, entretien avec l\'élève et la famille, solutions de remotivation ou de réorientation.',
        acteurs: 'CPE, professeur principal, psychologue de l\'Éducation nationale, référent décrochage, famille.',
        prevention: 'Repérer tôt les absences répétées et le désengagement.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 2, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Il dit qu\'il va arrêter le lycée.', t: 900 }],
        repliques: {
          A: { p: 'Merci de me le dire. J\'en parle à l\'équipe.', r: 'Vous allez l\'aider ?' },
          B: { p: 'C\'est son choix.', r: 'Ah bon...' },
          C: { p: 'Je lui parlerai quand il viendra.', r: 'Il vient presque plus...' },
          D: { p: 'Je signale ses absences.', r: 'D\'accord.' }
        }
      }
    },

    // =============== VALEURS DE LA RÉPUBLIQUE ET LAÏCITÉ ===============
    {
      id: 'refus-voltaire', cat: 'valeurs', titre: 'Un élève refuse d\'étudier Voltaire',
      tags: ['lycée technologique'], source: PAGE5,
      texte: "En 1re technologique, tu commences l'étude de « L'Ingénu » de Voltaire. Un élève refuse : « Ce livre attaque la religion, je ne l'étudierai pas et je ne viendrai pas à ces cours. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes, tu expliques qu'étudier une œuvre n'est pas y adhérer mais apprendre à la comprendre et à la discuter, tu rappelles que l'enseignement est obligatoire et qu'aucune conviction ne permet de s'en dispenser, et tu informes le CPE et le chef d'établissement.",
          fb: "Tu distingues étudier et croire, ce qui désamorce le conflit. Le cadre est rappelé clairement, et l'équipe est informée en cas d'absence." },
        { k: 'B', v: 'eviter', t: 'Tu lui proposes une autre œuvre pour éviter le conflit.',
          fb: "Accepter une contestation d'enseignement pour motif religieux, c'est céder sur un principe et ouvrir la porte à d'autres demandes." },
        { k: 'C', v: 'eviter', t: 'Tu lui réponds que la religion n\'a rien à faire à l\'école et qu\'il doit se taire.',
          fb: "La laïcité ne demande pas aux élèves de taire leurs convictions : elle interdit qu'elles servent à contester un enseignement. La réponse doit être explicative, pas brutale." },
        { k: 'D', v: 'acceptable', t: 'Tu rappelles que c\'est obligatoire, sans plus d\'explication.',
          fb: "Le cadre est juste, mais sans explication l'élève reste convaincu qu'on l'oblige à adhérer à l'œuvre." }
      ],
      grille: {
        valeurs: 'Laïcité, liberté de conscience, esprit critique.',
        cadre: CHARTE12 + ' ; ' + ASSID + ' ; ' + VADE + '.',
        immediat: 'Écoute, distinction entre étudier et adhérer, rappel du cadre.',
        moyen: 'Information du CPE et du chef d\'établissement ; dialogue avec la famille si l\'élève s\'absente ; signalement possible via le formulaire « atteinte à la laïcité ».',
        acteurs: 'CPE, chef d\'établissement, équipe académique Valeurs de la République, famille.',
        prevention: 'Présenter le sens de l\'étude des œuvres et la place de l\'esprit critique dès le début de la séquence.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 7, colere: true, groupe: [6, 8], ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Ce livre attaque la religion, je ne l\'étudierai pas.', t: 900 }],
        repliques: {
          A: { p: 'L\'étudier, ce n\'est pas y croire. C\'est apprendre à le discuter.', r: 'Hmm... vu comme ça.' },
          B: { p: 'Tu liras autre chose, si tu préfères.', r: 'Moi aussi je veux changer !', qui: 6 },
          C: { p: 'Ta religion, tu la gardes pour toi.', r: 'Vous me manquez de respect !' },
          D: { p: 'C\'est obligatoire.', r: 'Je viendrai pas.' }
        }
      }
    },

    {
      id: 'propagande-climat', cat: 'valeurs', titre: 'Des parents t\'accusent de propagande sur le climat',
      tags: ['collège', 'lycée'], source: PAGE5,
      texte: "Après une séquence sur les transferts d'énergie et le réchauffement climatique, des parents écrivent au chef d'établissement : ils t'accusent de « propagande écologiste » et de manquer à ta neutralité.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prépares avec le chef d'établissement une réponse qui s'appuie sur le programme officiel et sur les données scientifiques établies, en distinguant clairement les faits scientifiques des choix politiques, sur lesquels tu restes neutre.",
          fb: "La neutralité porte sur les opinions, pas sur les connaissances établies. Enseigner le consensus scientifique, au programme, n'est pas de la propagande." },
        { k: 'B', v: 'eviter', t: 'Tu supprimes la partie sur le climat de ta séquence pour éviter les problèmes.',
          fb: "Renoncer à un contenu du programme sous la pression, c'est manquer à ta mission." },
        { k: 'C', v: 'eviter', t: 'Tu réponds directement aux parents par mail, en défendant ton engagement pour la planète.',
          fb: "Répondre seul, et en affichant un engagement personnel, donne justement raison à l'accusation de partialité." },
        { k: 'D', v: 'acceptable', t: 'Tu laisses le chef d\'établissement gérer seul, sans t\'impliquer.',
          fb: "Le chef d'établissement doit être en première ligne, mais il a besoin de tes éléments pédagogiques pour répondre précisément." }
      ],
      grille: {
        valeurs: 'Neutralité du service public, rigueur scientifique, esprit critique.',
        cadre: 'Programmes officiels ; ' + NEUTRE + " ; éducation au développement durable.",
        immediat: 'Ne pas répondre seul, rassembler les éléments pédagogiques.',
        moyen: 'Réponse coordonnée avec la direction, éventuellement rencontre avec les parents.',
        acteurs: 'Chef d\'établissement, inspecteur pédagogique si besoin.',
        prevention: 'Expliciter en classe la différence entre fait scientifique, débat de société et opinion.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Des parents se plaignent de votre cours sur le climat.', t: 700 }],
        repliques: {
          A: { p: 'Voici le programme et les sources. Répondons ensemble.', r: 'Parfait, c\'est solide.', qui: 'visiteur' },
          B: { p: 'Je supprime cette partie.', r: 'Elle est pourtant au programme...', qui: 'visiteur' },
          C: { p: 'Je leur réponds moi-même !', r: 'Attendez, mieux vaut passer par moi.', qui: 'visiteur' },
          D: { p: 'Je vous laisse gérer.', r: 'J\'aurai besoin de vos éléments.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'coran-proselytisme', cat: 'valeurs', titre: 'Un parent t\'accuse de prosélytisme',
      tags: ['collège'], source: PAGE5,
      texte: "En histoire, pour un chapitre sur les débuts de l'islam, tu donnes en devoir l'étude d'un court extrait du Coran. Un parent refuse que son enfant le fasse et menace de porter plainte pour prosélytisme.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu informes immédiatement le chef d'établissement, tu lui expliques la démarche historique (étudier un texte comme source, pas comme vérité religieuse), et vous proposez ensemble une rencontre au parent pour expliquer le programme.",
          fb: "L'étude des faits religieux est au programme et se fait avec une démarche historique. La direction doit être informée de la menace et te soutenir." },
        { k: 'B', v: 'eviter', t: 'Tu retires le document et tu t\'excuses auprès du parent.',
          fb: "Ton travail était conforme au programme. T'excuser laisse croire que tu as commis une faute." },
        { k: 'C', v: 'eviter', t: 'Tu réponds au parent qu\'il n\'a pas à juger ton cours et que tu maintiens le devoir.',
          fb: "Tu as raison sur le fond, mais l'affrontement direct envenime la situation. La direction doit être dans la boucle." },
        { k: 'D', v: 'acceptable', t: 'Tu dispenses l\'élève de ce devoir, sans en parler à personne.',
          fb: "Cela calme le parent, mais c'est une exemption pour motif religieux, et une menace de plainte doit être connue de la direction." }
      ],
      grille: {
        valeurs: 'Laïcité, distinction entre savoir et croire, protection des personnels.',
        cadre: "Programme d'histoire (étude des faits religieux) ; " + CHARTE12 + " ; protection fonctionnelle, accordable sans demande quand les faits sont établis (plan de décembre 2024).",
        immediat: 'Informer la direction.',
        moyen: 'Rencontre avec le parent, appui de l\'équipe académique Valeurs de la République si besoin.',
        acteurs: 'Chef d\'établissement, inspecteur d\'histoire-géographie, équipe académique Valeurs de la République.',
        prevention: 'Présenter aux élèves, et si besoin aux familles, la démarche historique sur les faits religieux.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'C\'est du prosélytisme, je vais porter plainte !', t: 700 }],
        repliques: {
          A: { p: 'Je préviens la direction et je vous propose une rencontre pour expliquer le programme.', r: 'Bon, je veux bien vous écouter.', qui: 'visiteur' },
          B: { p: 'Pardon, je retire ce document.', r: 'Vous voyez, vous aviez tort.', qui: 'visiteur' },
          C: { p: 'Vous n\'avez pas à juger mon cours.', r: 'On verra ça au tribunal !', qui: 'visiteur' },
          D: { p: 'Votre enfant est dispensé.', r: 'C\'est la moindre des choses.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'quitte-tp-conviction', cat: 'valeurs', titre: 'Un élève quitte un TP au nom de ses convictions',
      tags: ['collège', 'lycée'], source: SVT25,
      texte: "Lors d'une activité pratique, tu distribues des fragments de foie sur les paillasses. Un élève se lève et quitte la salle en expliquant que cela heurte ses convictions et qu'il invoque sa liberté de conscience.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le fais revenir (sans le laisser seul hors de la salle), tu échanges calmement avec lui sur l'objectif scientifique de l'activité, tu rappelles que l'enseignement est obligatoire, et tu informes le CPE ; vous pourrez en parler avec la famille.",
          fb: "L'élève ne peut pas rester sans surveillance ni se soustraire à un enseignement au nom de ses convictions. L'échange sur le sens scientifique de l'activité aide à le faire revenir." },
        { k: 'B', v: 'eviter', t: 'Tu le laisses partir : c\'est sa liberté de conscience.',
          fb: "La liberté de conscience ne permet pas de refuser un enseignement, et l'élève se retrouve seul, sans surveillance." },
        { k: 'C', v: 'eviter', t: 'Tu le punis immédiatement pour avoir quitté la salle, sans discuter.',
          fb: "Il faut le faire revenir et réagir, mais sans échange tu ne traites pas la question de fond et tu risques de braquer l'élève." },
        { k: 'D', v: 'acceptable', t: 'Tu le fais revenir et tu le laisses observer sans manipuler, sans autre suite.',
          fb: "Le retour en classe est essentiel, mais il manque l'échange sur le sens de l'activité et l'information du CPE." }
      ],
      grille: {
        valeurs: 'Laïcité, liberté de conscience, rigueur scientifique.',
        cadre: CHARTE12 + ' ; ' + ASSID + " ; obligation de surveillance ; " + VADE + '.',
        immediat: 'Faire revenir l\'élève, échanger calmement.',
        moyen: 'Information du CPE, dialogue avec la famille, signalement si la contestation se répète.',
        acteurs: 'CPE, chef d\'établissement, famille, équipe académique Valeurs de la République.',
        prevention: 'Annoncer et expliquer à l\'avance le déroulé et le but des activités pratiques.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 4, colere: true, groupe: [3, 5], ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Ça heurte mes convictions, je sors.', t: 900 }],
        repliques: {
          A: { p: 'Reviens, s\'il te plaît. Parlons du but de cette activité.', r: 'D\'accord... j\'écoute.' },
          B: { p: 'Vas-y, c\'est ton droit.', r: 'Moi aussi je sors !', qui: 5 },
          C: { p: 'Tu auras une punition.', r: 'C\'est injuste !' },
          D: { p: 'Reviens, tu observeras seulement.', r: 'Bon.' }
        }
      }
    },

    {
      id: 'maltraitance-animale-cap', cat: 'valeurs', titre: 'Des élèves t\'accusent de maltraitance animale',
      tags: ['lycée pro', 'CAP', 'hôtellerie-restauration'], source: HR25,
      texte: "En terminale CAP, lors d'une séance sur les viandes et leur découpe, quatre élèves t'accusent de maltraitance animale, insultent la classe et quittent brutalement la salle.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu sécurises la situation (la vie scolaire est prévenue pour prendre en charge les élèves sortis), tu reprends la séance avec la classe, puis tu rédiges un rapport sur les insultes et le départ, et tu proposes un temps d'échange sur leurs convictions et les exigences du métier.",
          fb: "Les élèves sortis doivent être pris en charge, les insultes signalées. Leurs convictions peuvent se discuter, mais la découpe fait partie du diplôme qu'ils préparent." },
        { k: 'B', v: 'eviter', t: 'Tu les laisses partir et tu reprends le cours sans rien dire.',
          fb: "Quatre élèves sont sans surveillance, et les insultes restent sans réponse." },
        { k: 'C', v: 'eviter', t: 'Tu les poursuis dans le couloir en laissant la classe seule.',
          fb: "Tu laisses le reste de la classe sans adulte, dans un atelier avec du matériel tranchant." },
        { k: 'D', v: 'acceptable', t: 'Tu préviens la vie scolaire et tu décides de supprimer les séances de découpe pour ces élèves.',
          fb: "La prise en charge est assurée, mais supprimer une compétence du diplôme n'est pas possible et ne règle rien." }
      ],
      grille: {
        valeurs: 'Respect, liberté de conscience dans le cadre des exigences de la formation, sécurité.',
        cadre: "Référentiel du diplôme préparé ; " + ASSID + " ; obligation de surveillance ; procédure disciplinaire possible pour les insultes.",
        immediat: 'Prise en charge des élèves sortis, sécurité de l\'atelier.',
        moyen: 'Rapport d\'incident, entretien, échange avec le DDFPT et les familles sur les exigences du métier.',
        acteurs: 'Vie scolaire, CPE, DDFPT, chef d\'établissement, familles.',
        prevention: 'Présenter dès l\'orientation et en début de formation les réalités du métier.'
      },
      scene: {
        decor: 'cuisine', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: 'C\'est de la maltraitance animale !', t: 700 }, { qui: 'cible2', txt: 'On se casse !', t: 2100 }],
        repliques: {
          A: { p: 'Vie scolaire, s\'il vous plaît. On reprend, et on en reparlera.', r: 'Bon...', qui: 2 },
          B: { p: 'Bon, on continue sans eux.', r: 'Ils sont où, là ?', qui: 2 },
          C: { p: 'Revenez ! Vous, attendez-moi !', r: 'On fait quoi avec les couteaux ?', qui: 2 },
          D: { p: 'Vous ne ferez plus de découpe.', r: 'Mais c\'est au diplôme...', qui: 5 }
        }
      }
    },

    {
      id: 'absences-religieuses', cat: 'valeurs', titre: 'Demandes d\'absence pour motif religieux',
      tags: ['collège', 'lycée'], source: PAGE5,
      texte: "Un élève te demande s'il peut être absent pour une fête religieuse bouddhiste (le Vesak). Une autre élève t'annonce qu'elle ne viendra plus le samedi matin pour des raisons religieuses.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu expliques que ce n'est pas à toi de décider et tu les orientes vers le CPE : une absence ponctuelle pour une grande fête religieuse peut être autorisée par le chef d'établissement, mais une absence systématique le samedi est incompatible avec l'obligation d'assiduité.",
          fb: "Les deux demandes ne se valent pas : une autorisation ponctuelle est possible, une absence régulière ne l'est pas. Et la décision revient à l'établissement, pas à toi seul." },
        { k: 'B', v: 'eviter', t: 'Tu acceptes les deux demandes : la liberté religieuse doit être respectée.',
          fb: "Tu n'as pas le pouvoir d'autoriser une absence, et une absence chaque samedi contredit l'obligation d'assiduité." },
        { k: 'C', v: 'eviter', t: 'Tu refuses les deux : l\'école est laïque.',
          fb: "La laïcité n'interdit pas une absence ponctuelle pour une grande fête religieuse : celle-ci peut être autorisée." },
        { k: 'D', v: 'acceptable', t: 'Tu leur dis de faire une demande écrite, sans autre explication.',
          fb: "Le circuit est bon, mais sans explication l'élève du samedi ne comprend pas pourquoi sa demande pose problème." }
      ],
      grille: {
        valeurs: 'Laïcité, liberté de culte, égalité devant l\'obligation scolaire.',
        cadre: ASSID + " ; autorisations d'absence possibles pour les grandes fêtes religieuses, décidées par le chef d'établissement ; " + VADE + '.',
        immediat: 'Orienter vers le CPE, expliquer la différence entre les deux demandes.',
        moyen: 'Échange avec la famille pour l\'absence du samedi, suivi de l\'assiduité.',
        acteurs: 'CPE, chef d\'établissement, familles.',
        prevention: 'Faire connaître les règles d\'absence en début d\'année.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, cible2: 2, groupe: [], ambiance: 'bavardage', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Je peux être absent pour le Vesak ?', t: 700 }, { qui: 'cible2', txt: 'Moi, je ne viendrai plus le samedi.', t: 2300 }],
        repliques: {
          A: { p: 'Voyez le CPE. Une fête ponctuelle, peut-être ; tous les samedis, non.', r: 'D\'accord, je comprends.', qui: 'cible2' },
          B: { p: 'Pas de souci, pour les deux.', r: 'Cool, plus de samedi !', qui: 'cible2' },
          C: { p: 'Non, l\'école est laïque.', r: 'Mais c\'est une grande fête...', qui: 'cible' },
          D: { p: 'Faites une demande écrite.', r: 'Et si c\'est refusé ?', qui: 'cible2' }
        }
      }
    },

    {
      id: 'parent-accompagnateur-tenue', cat: 'valeurs', titre: 'Un parent accompagnateur porte une tenue religieuse',
      tags: ['collège', 'sortie scolaire'], source: PAGE5,
      texte: "Pour une sortie scolaire, une mère d'élève s'est proposée comme accompagnatrice. Le jour de la sortie, elle porte une tenue qui manifeste son appartenance religieuse. Un collègue te dit qu'il faut lui refuser l'accès à la sortie.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu accueilles normalement cette accompagnatrice : en l'état du droit, les parents accompagnateurs ne sont pas soumis par principe à la neutralité. Tu restes attentif à l'absence de prosélytisme, et en cas de doute ou de difficulté, tu t'en remets au chef d'établissement.",
          fb: "Selon le Conseil d'État, les parents accompagnateurs ne sont pas soumis à la neutralité des agents ; des restrictions ne sont possibles qu'en cas de prosélytisme ou de trouble au bon fonctionnement du service. Le sujet est débattu au Parlement : il faut suivre l'évolution des textes." },
        { k: 'B', v: 'eviter', t: 'Tu lui refuses l\'accès à la sortie, comme le demande ton collègue.',
          fb: "Refuser par principe n'a pas de base juridique en l'état actuel du droit, et peut être vécu comme une discrimination." },
        { k: 'C', v: 'eviter', t: 'Tu lui demandes d\'enlever sa tenue si elle veut venir.',
          fb: "C'est appliquer aux parents une obligation de neutralité qui ne les concerne pas par principe." },
        { k: 'D', v: 'acceptable', t: 'Tu la laisses venir, mais tu annules sa participation aux sorties suivantes pour éviter les débats.',
          fb: "La décision du jour est juste, mais écarter ensuite cette mère revient au même refus, de façon détournée." }
      ],
      grille: {
        valeurs: 'Laïcité, liberté de conscience, non-discrimination, neutralité des agents (qui ne s\'étend pas aux usagers).',
        cadre: "Étude du Conseil d'État de 2013 : les parents accompagnateurs ne sont pas soumis par principe à la neutralité religieuse, des restrictions restant possibles en cas de prosélytisme ou de trouble ; " + VADE + " ; textes en discussion au Parlement (à revérifier).",
        immediat: 'Accueil normal, vigilance sur le prosélytisme.',
        moyen: 'En cas de désaccord dans l\'équipe, clarifier la règle avec le chef d\'établissement.',
        acteurs: 'Chef d\'établissement, équipe académique Valeurs de la République.',
        prevention: 'Préciser en amont les règles de la sortie (rôle, consignes) à tous les accompagnateurs.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 2, ambiance: 'bavardage', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'visiteur', txt: 'Bonjour, je suis là pour la sortie.', t: 700 }],
        repliques: {
          A: { p: 'Bienvenue, merci de nous accompagner.', r: 'Avec plaisir.', qui: 'visiteur' },
          B: { p: 'Désolé, vous ne pouvez pas venir.', r: 'C\'est une discrimination.', qui: 'visiteur' },
          C: { p: 'Vous devez retirer votre tenue.', r: 'Je ne suis pas fonctionnaire !', qui: 'visiteur' },
          D: { p: 'Venez aujourd\'hui, mais ce sera la dernière fois.', r: 'Pourquoi ?', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'aesh-cathedrale', cat: 'valeurs', titre: 'L\'AESH refuse d\'entrer dans une cathédrale',
      tags: ['sortie scolaire', 'inclusion'], source: NICE25,
      texte: "Lors d'une sortie patrimoine, l'AESH qui accompagne un élève en situation de handicap refuse d'entrer dans la cathédrale pour des raisons religieuses. L'élève risque de ne pas pouvoir suivre la visite.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu échanges discrètement avec l'AESH : la visite est culturelle, pas cultuelle, et l'accompagnement de l'élève fait partie de ses missions. Tu t'assures que l'élève peut suivre la visite, puis tu informes le chef d'établissement et le coordonnateur de l'accompagnement.",
          fb: "L'AESH est un agent public : ses convictions ne peuvent pas l'empêcher d'exercer sa mission, et visiter un monument n'est pas un acte religieux. La priorité reste l'élève." },
        { k: 'B', v: 'eviter', t: 'Tu laisses l\'AESH dehors avec l\'élève, qui ne visitera pas la cathédrale.',
          fb: "L'élève en situation de handicap est privé de la sortie à cause d'un refus qui ne lui appartient pas. C'est une rupture d'égalité." },
        { k: 'C', v: 'eviter', t: 'Tu recadres sévèrement l\'AESH devant les élèves.',
          fb: "Le rappel du cadre est nécessaire, mais devant les élèves il humilie une collègue et crée un conflit public." },
        { k: 'D', v: 'acceptable', t: 'Tu prends toi-même en charge l\'élève pendant la visite, sans en reparler ensuite.',
          fb: "L'élève visite, c'est l'essentiel du moment, mais la question de fond n'est pas traitée et se reposera." }
      ],
      grille: {
        valeurs: 'Neutralité des agents, laïcité (visite culturelle et non cultuelle), égalité d\'accès pour l\'élève en situation de handicap.',
        cadre: NEUTRE + " ; missions de l'AESH ; loi du 11 février 2005 pour l'égalité des droits et des chances des personnes handicapées.",
        immediat: 'Échange discret, continuité de l\'accompagnement de l\'élève.',
        moyen: 'Information du chef d\'établissement et du coordonnateur (PIAL ou PAS selon les territoires).',
        acteurs: 'AESH, chef d\'établissement, coordonnateur de l\'accompagnement, équipe Valeurs de la République.',
        prevention: 'Présenter à l\'avance le programme de la sortie à tous les accompagnateurs.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 60, y: 24 }, cible: 9, ambiance: 'bavardage', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'visiteur', txt: 'Je n\'entrerai pas dans la cathédrale.', t: 700 }, { qui: 'cible', txt: 'Alors moi je visite pas ?', t: 2300 }],
        repliques: {
          A: { p: 'C\'est une visite culturelle, et ton élève a besoin de toi.', r: 'D\'accord, j\'y vais.', qui: 'visiteur' },
          B: { p: 'Restez dehors tous les deux.', r: 'C\'est pas juste...' },
          C: { p: 'C\'est inadmissible !', r: 'Ne me parlez pas comme ça.', qui: 'visiteur' },
          D: { p: 'Je m\'occupe de lui.', r: 'Merci, monsieur.' }
        }
      }
    },

    {
      id: 'eloge-autoritaire', cat: 'valeurs', titre: 'Un élève fait l\'éloge d\'un régime autoritaire',
      tags: ['lycée', 'voyage scolaire'], source: DOC25,
      texte: "Dans le bus d'un voyage scolaire en Allemagne, un élève fait à voix haute l'éloge d'un dirigeant autoritaire des années 1930 et de la « puissance » du pays à cette époque. Quelques élèves rient.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu réagis immédiatement et calmement : tu rappelles ce qu'a été ce régime et ses crimes, tu signifies que ces propos ne sont pas acceptables, puis tu reprends la discussion au calme avec l'élève et tu informes le chef d'établissement au retour.",
          fb: "Ne pas laisser passer, sans transformer le bus en tribune : les faits historiques répondent à l'éloge, et la suite se gère au calme avec l'établissement." },
        { k: 'B', v: 'eviter', t: 'Tu ignores : c\'est de la provocation d\'adolescent.',
          fb: "Laisser passer, c'est laisser croire aux autres élèves que ces propos sont acceptables." },
        { k: 'C', v: 'eviter', t: 'Tu le fais descendre du bus à la prochaine halte.',
          fb: "Tu restes responsable de l'élève pendant tout le voyage : le laisser hors du groupe est impossible." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes de se taire, et tu n\'y reviens pas.',
          fb: "Les propos s'arrêtent, mais l'occasion d'éduquer, et le signalement, manquent." }
      ],
      grille: {
        valeurs: 'Mémoire, dignité humaine, refus du racisme et de l\'antisémitisme, esprit critique.',
        cadre: "Missions de l'école : transmettre les valeurs de la République ; vademecum « Agir contre le racisme et l'antisémitisme » (mis à jour en 2026) ; obligation de surveillance pendant le voyage.",
        immediat: 'Réaction immédiate et argumentée.',
        moyen: 'Entretien, information du chef d\'établissement, travail pédagogique éventuel avec les collègues d\'histoire.',
        acteurs: 'Chef d\'établissement, CPE, professeurs d\'histoire, famille.',
        prevention: 'Préparer le voyage par un travail historique en amont.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 8, groupe: [7, 9], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'Lui au moins, il avait rendu le pays puissant !', t: 900 }],
        repliques: {
          A: { p: 'Ce régime a fait des millions de victimes. On en reparle tous les deux.', r: '... je voulais pas dire ça.' },
          B: { p: '...', r: 'Haha, il a raison !', qui: 9 },
          C: { p: 'Tu descends à la prochaine halte !', r: 'Vous pouvez pas faire ça !' },
          D: { p: 'Tais-toi.', r: 'On peut plus rien dire.' }
        }
      }
    },

    {
      id: 'ecole-raciste', cat: 'valeurs', titre: '« L\'École est raciste »',
      tags: ['lycée'], source: BAC3,
      texte: "Pendant un cours d'histoire, un élève affirme : « De toute façon, l'École est raciste. » Plusieurs camarades approuvent.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends la remarque au sérieux : tu demandes sur quoi il s'appuie, tu distingues les expériences vécues des généralisations, tu rappelles le principe d'égalité et ce qui existe pour lutter contre les discriminations, et tu proposes d'en faire un vrai travail argumenté.",
          fb: "Balayer la remarque nourrirait le sentiment d'injustice. L'écouter, puis l'examiner avec des faits et des arguments, c'est exactement l'esprit critique que l'école doit former." },
        { k: 'B', v: 'eviter', t: 'Tu réponds sèchement que c\'est faux et tu reprends le cours.',
          fb: "Fermer la discussion confirme le sentiment de ne pas être entendu." },
        { k: 'C', v: 'eviter', t: 'Tu approuves pour te montrer proche des élèves.',
          fb: "Une généralisation n'est pas un constat. Approuver sans examen n'aide pas les élèves à penser." },
        { k: 'D', v: 'acceptable', t: 'Tu proposes d\'en parler en fin d\'heure, en privé.',
          fb: "Cela évite un débat improvisé, mais la question a été posée devant toute la classe et mérite une réponse collective." }
      ],
      grille: {
        valeurs: 'Égalité, non-discrimination, esprit critique.',
        cadre: "Principe d'égalité et de non-discrimination ; vademecum « Agir contre le racisme et l'antisémitisme » (mis à jour en 2026).",
        immediat: 'Écouter, questionner, distinguer vécu et généralisation.',
        moyen: 'Débat argumenté préparé ; si un fait précis de discrimination est rapporté, le traiter avec la direction.',
        acteurs: 'Collègues d\'EMC, CPE, chef d\'établissement si un fait est signalé.',
        prevention: 'Faire vivre des espaces de parole cadrés (débats réglés, conseils de délégués).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 10, groupe: [9, 11], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'De toute façon, l\'École est raciste.', t: 900 }],
        repliques: {
          A: { p: 'Qu\'est-ce qui te fait dire ça ? Examinons-le sérieusement.', r: 'Ben... je vais vous expliquer.' },
          B: { p: 'C\'est faux. On reprend.', r: 'Vous voyez, on nous écoute jamais.' },
          C: { p: 'Tu n\'as pas tort.', r: 'Même le prof le dit !', qui: 9 },
          D: { p: 'On en parle à la fin, tous les deux.', r: 'D\'accord.' }
        }
      }
    },

    {
      id: 'justifie-guerre', cat: 'valeurs', titre: 'Un élève justifie une guerre pendant un exposé',
      tags: ['lycée'], source: NICE25,
      texte: "Lors d'un exposé sur la Russie, un élève justifie la guerre menée en Ukraine et présente l'invasion comme légitime.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le laisses terminer, puis tu reprends avec la classe en distinguant les faits établis, le droit international et les opinions, en t'appuyant sur des sources fiables, et tu fais travailler la classe sur la vérification de l'information.",
          fb: "Tu ne censures pas, mais tu ne laisses pas une présentation partiale passer pour un exposé neutre. Les faits et le droit international donnent le cadre de la discussion." },
        { k: 'B', v: 'eviter', t: 'Tu interromps l\'exposé et tu lui mets une mauvaise note pour ses idées.',
          fb: "On n'évalue pas une opinion par la note. Ce qui doit être évalué, c'est la rigueur de l'exposé et des sources." },
        { k: 'C', v: 'eviter', t: 'Tu laisses passer pour ne pas entrer dans un débat politique.',
          fb: "Ne pas réagir laisse croire à la classe que tout se vaut. Rappeler les faits n'est pas prendre parti." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes de refaire l\'exposé en citant ses sources.',
          fb: "La démarche est bonne, mais la classe a entendu l'exposé : une reprise collective était aussi nécessaire." }
      ],
      grille: {
        valeurs: 'Esprit critique, vérité des faits, paix et droit international.',
        cadre: 'Programmes (histoire-géographie, EMC, EMI) ; ' + NEUTRE + ' (pas d\'opinion personnelle, mais rappel des faits).',
        immediat: 'Laisser finir, reprendre avec la classe.',
        moyen: 'Séance sur les sources et la désinformation.',
        acteurs: 'Professeur documentaliste, collègues d\'histoire-géographie.',
        prevention: 'Fixer des exigences de sources pour tous les exposés.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 0, groupe: [1, 6], ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Et donc cette invasion était légitime.', t: 900 }],
        repliques: {
          A: { p: 'Merci. Séparons maintenant les faits, le droit et les opinions.', r: 'D\'accord, on peut vérifier.', qui: 1 },
          B: { p: 'Stop. 5 sur 20.', r: 'Pour mes idées ?' },
          C: { p: 'Merci, exposé suivant.', r: 'Donc il a raison ?', qui: 1 },
          D: { p: 'Refais-le en citant tes sources.', r: 'OK...' }
        }
      }
    },

    {
      id: 'fake-scientifique', cat: 'valeurs', titre: 'Un élève affirme qu\'un fait scientifique est un « fake »',
      tags: ['lycée'], source: BAC3,
      texte: "Tu présentes une mission Apollo en physique. Un élève lance : « Tout le monde sait que c'est un fake, on n'est jamais allé sur la Lune. » La classe s'agite.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu prends l'affirmation comme point de départ : quelles preuves existent, d'où viennent ses sources, comment on vérifie une information. Tu fais travailler la classe sur la démarche scientifique.",
          fb: "Démonter une théorie du complot par l'autorité ne marche pas. Apprendre à examiner des preuves, c'est donner aux élèves un outil durable." },
        { k: 'B', v: 'eviter', t: 'Tu te moques de lui devant la classe.',
          fb: "L'humiliation renforce souvent l'adhésion aux théories du complot et ferme toute discussion." },
        { k: 'C', v: 'acceptable', t: 'Tu réponds que c\'est prouvé et tu passes à la suite.',
          fb: "C'est vrai, mais sans montrer comment on le sait, l'élève reste sur sa position." },
        { k: 'D', v: 'eviter', t: 'Tu lui réponds que chacun peut avoir son opinion.',
          fb: "Un fait établi n'est pas une opinion. Le présenter ainsi brouille la différence entre savoir et croyance." }
      ],
      grille: {
        valeurs: 'Esprit critique, rationalité, rapport à la vérité.',
        cadre: 'Programmes de sciences ; éducation aux médias et à l\'information.',
        immediat: 'Transformer l\'affirmation en question à examiner.',
        moyen: 'Séquence sur les sources et la démarche scientifique, avec le professeur documentaliste.',
        acteurs: 'Professeur documentaliste, collègues de sciences.',
        prevention: 'Travailler régulièrement la distinction fait, hypothèse, opinion.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 5, groupe: [4, 11], ambiance: 'agitation', travail: false,
        intro: [{ qui: 'cible', txt: 'C\'est un fake, on est jamais allé sur la Lune !', t: 900 }],
        repliques: {
          A: { p: 'Intéressant. Quelles preuves avons-nous ? Vérifions ensemble.', r: 'Ah, il y a des miroirs là-haut ?' },
          B: { p: 'Et la Terre est plate aussi ?', r: 'Vous verrez, j\'ai raison.' },
          C: { p: 'C\'est prouvé, on continue.', r: 'Mouais.' },
          D: { p: 'Chacun son opinion.', r: 'Vous voyez, c\'est un débat !' }
        }
      }
    },

    {
      id: 'refus-evars', cat: 'valeurs', titre: 'Un parent refuse la séance d\'éducation à la vie affective',
      tags: ['collège', 'lycée'], source: BAC3,
      texte: "Un parent t'écrit qu'il refuse que son enfant assiste à la séance d'éducation à la vie affective et relationnelle, et à la sexualité, prévue la semaine prochaine.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu informes le chef d'établissement et tu proposes, avec lui, une rencontre au parent pour présenter le contenu de la séance, adapté à l'âge des élèves, et rappeler qu'il s'agit d'un enseignement obligatoire.",
          fb: "Le programme EVARS est obligatoire depuis la rentrée 2025. Expliquer son contenu concret rassure souvent les familles plus qu'un simple rappel de la règle." },
        { k: 'B', v: 'eviter', t: 'Tu dispenses l\'élève : c\'est le choix des parents.',
          fb: "Ce n'est pas une activité facultative : il n'y a pas de dispense prévue pour convenance personnelle." },
        { k: 'C', v: 'eviter', t: 'Tu réponds au parent que la loi s\'impose à lui, sans plus.',
          fb: "Le cadre est juste, mais une réponse sèche ferme le dialogue et risque de conduire à des absences." },
        { k: 'D', v: 'acceptable', t: 'Tu transmets le message au CPE et tu n\'interviens plus.',
          fb: "L'information circule, mais tu es le mieux placé pour présenter le contenu de la séance." }
      ],
      grille: {
        valeurs: 'Protection des enfants, égalité, respect de soi et des autres.',
        cadre: "Programme d'éducation à la vie affective et relationnelle, et à la sexualité, publié au BO du 6 février 2025, obligatoire depuis la rentrée 2025 ; " + ASSID + '.',
        immediat: 'Informer la direction, proposer un échange.',
        moyen: 'Rencontre avec le parent, présentation des objectifs et des supports.',
        acteurs: 'Chef d\'établissement, infirmier, CPE, intervenants du projet EVARS.',
        prevention: 'Présenter le programme EVARS aux familles en début d\'année.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Mon enfant n\'assistera pas à cette séance.', t: 700 }],
        repliques: {
          A: { p: 'Je vous propose de vous présenter son contenu, avec la direction.', r: 'D\'accord, je veux savoir ce qui sera dit.', qui: 'visiteur' },
          B: { p: 'Très bien, il est dispensé.', r: 'Merci.', qui: 'visiteur' },
          C: { p: 'La loi s\'impose à vous.', r: 'On verra bien.', qui: 'visiteur' },
          D: { p: 'Voyez avec le CPE.', r: 'Encore quelqu\'un d\'autre...', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'theorie-genre', cat: 'valeurs', titre: 'Un élève t\'accuse de diffuser une « théorie du genre »',
      tags: ['lycée'], source: BAC3,
      texte: "En sciences économiques et sociales, pendant un cours sur la socialisation, un élève t'accuse de diffuser une « théorie du genre » pour influencer la classe.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu expliques que le concept de genre est un outil d'analyse en sciences sociales, au programme, qui sert à étudier comment la société construit des rôles masculins et féminins, et tu montres sur des données en quoi cela consiste, sans porter de jugement sur les choix de chacun.",
          fb: "Tu réponds par le savoir : définir le concept, montrer comment il s'appuie sur des données, et rappeler qu'il s'agit d'analyser la société, pas d'imposer une manière de vivre." },
        { k: 'B', v: 'eviter', t: 'Tu abandonnes cette partie du cours.',
          fb: "C'est une notion au programme : y renoncer sous la pression, c'est manquer à ta mission." },
        { k: 'C', v: 'eviter', t: 'Tu le traites de réactionnaire devant la classe.',
          fb: "Disqualifier l'élève ferme le débat et sort de la neutralité attendue." },
        { k: 'D', v: 'acceptable', t: 'Tu réponds que c\'est au programme et tu continues.',
          fb: "C'est exact, mais une définition claire du concept aurait levé le malentendu." }
      ],
      grille: {
        valeurs: 'Égalité entre les femmes et les hommes, esprit critique, rigueur scientifique.',
        cadre: CHARTE12 + ' ; programmes de SES ; ' + NEUTRE + '.',
        immediat: 'Définir le concept, s\'appuyer sur des données.',
        moyen: 'Si la contestation se répète ou vient de la famille, en informer la direction.',
        acteurs: 'Chef d\'établissement, inspecteur de SES, référent égalité filles-garçons.',
        prevention: 'Définir les concepts et leur statut scientifique dès leur introduction.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 6, colere: true, groupe: [7, 0], ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Vous nous faites la théorie du genre !', t: 900 }],
        repliques: {
          A: { p: 'Le genre est un concept d\'analyse. Regardons ces données ensemble.', r: 'Ah, c\'est pas ce que je croyais.' },
          B: { p: 'Bon, on passe à autre chose.', r: 'J\'avais raison alors !' },
          C: { p: 'Toi, tu es réactionnaire.', r: 'Vous voyez, il nous juge !' },
          D: { p: 'C\'est au programme.', r: 'Ça veut rien dire.' }
        }
      }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
