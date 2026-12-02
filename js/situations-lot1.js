// Lot 1 : « Lancer et conduire une séance » et « Gestion de classe et posture ».
// Cadre réglementaire vérifié dans docs/veille-reglementaire.md (décembre 2026).

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const HR25 = 'Rapport du jury CAPLP hôtellerie-restauration, session 2025';
  const DOC25 = 'Rapport du jury CAPES externe de documentation, session 2025';
  const COIF24 = 'Rapport du jury CAPLP coiffure, session 2024';
  const BAC3 = 'devenirenseignant.gouv.fr : exemples de questions pour l\'épreuve d\'entretien (concours à bac + 3)';
  const REF = "Référentiel des compétences professionnelles des métiers du professorat et de l'éducation (arrêté du 1er juillet 2013)";
  const PUN = 'punitions prévues par le règlement intérieur, individualisées et indépendantes des résultats scolaires (circulaire du 27 mai 2014)';
  const TEL = "interdiction de l'utilisation du téléphone portable par les élèves (article L511-5 du Code de l'éducation), étendue au lycée à la rentrée 2026, avec confiscation possible selon le règlement intérieur";

  const lot = [

    // =============== LANCER ET CONDUIRE UNE SÉANCE ===============
    {
      id: 'premier-cours', cat: 'seance', titre: 'Premier cours avec une nouvelle classe',
      tags: ['lycée pro', '2de bac pro'], source: CREE,
      texte: "Première heure avec une classe de 2de bac pro que tu ne connais pas. Les élèves entrent bruyamment, plusieurs gardent leur blouson et filent s'installer au fond. L'un d'eux lance : « C'est vous le nouveau ? »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu accueilles les élèves à la porte, tu les fais s'installer, tu poses calmement trois ou quatre règles de fonctionnement, puis tu lances une première activité courte qu'ils peuvent réussir.",
          fb: "Les premières minutes installent le cadre pour toute l'année. Des règles peu nombreuses, claires et tout de suite appliquées, suivies d'une réussite rapide, valent mieux qu'un long discours." },
        { k: 'B', v: 'eviter', t: 'Tu commences directement le cours pour ne pas perdre de temps : les règles viendront quand il y aura un problème.',
          fb: "Sans cadre posé dès le départ, chaque règle introduite plus tard ressemblera à une punition. Il est beaucoup plus dur de reprendre la main que de la prendre." },
        { k: 'C', v: 'acceptable', t: "Tu te présentes longuement et tu lis l'intégralité du règlement intérieur pendant une demi-heure.",
          fb: "Poser le cadre est utile, mais une demi-heure de lecture fait décrocher la classe. Mieux vaut quelques règles expliquées et appliquées immédiatement." },
        { k: 'D', v: 'eviter', t: 'Tu cherches à te faire apprécier : tu les laisses se placer où ils veulent, tu fais des blagues et tu promets peu de devoirs.',
          fb: "Chercher à plaire installe une relation sans cadre. Les élèves ont besoin d'un adulte bienveillant mais exigeant, pas d'un copain." }
      ],
      grille: {
        valeurs: 'Respect mutuel, règles communes connues de tous, droit de chacun à apprendre.',
        cadre: REF + " (organiser un mode de fonctionnement du groupe favorisant l'apprentissage) ; règlement intérieur.",
        immediat: 'Accueil à la porte, placement, règles explicites, activité courte et réussie.',
        moyen: 'Appliquer les règles avec constance, les afficher, y revenir les premières semaines, éventuellement un plan de classe.',
        acteurs: 'Professeur principal, CPE, collègues de l\'équipe pédagogique.',
        prevention: 'Se renseigner sur la classe avant le premier cours et préparer précisément le déroulé de la première heure.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 10, groupe: [9, 11, 6], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: "C'est vous le nouveau ?", t: 900 }],
        repliques: {
          A: { p: 'Bonjour. Installez-vous, on commence par trois règles.', r: "D'accord..." },
          B: { p: 'Bon, sortez vos cahiers.', r: 'Quels cahiers ?' },
          C: { p: 'Article 1 du règlement intérieur...', r: 'On s\'ennuie là.' },
          D: { p: 'Mettez-vous où vous voulez !', r: 'Trop bien, pas de devoirs !' }
        }
      }
    },

    {
      id: 'consigne-mal-comprise', cat: 'seance', titre: 'La moitié de la classe a mal compris la consigne',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu as donné à l'oral la consigne d'un exercice de quinze minutes. Au bout de cinq minutes, en passant dans les rangs, tu constates que la moitié de la classe fait autre chose que ce qui est demandé.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu arrêtes toute la classe, tu fais reformuler la consigne par un élève, tu l'écris au tableau avec un exemple, puis tu relances le travail.",
          fb: "Quand la moitié de la classe se trompe, c'est la consigne qu'il faut reprendre, collectivement. Écrite, reformulée et illustrée, elle devient accessible à tous." },
        { k: 'B', v: 'acceptable', t: 'Tu repasses voir chaque élève qui s\'est trompé pour lui réexpliquer individuellement.',
          fb: "L'aide individuelle est utile pour quelques élèves, mais ici elle prend tout le temps de l'exercice et laisse les autres attendre. Il fallait d'abord une reprise collective." },
        { k: 'C', v: 'eviter', t: 'Tu laisses faire : ils comprendront à la correction.',
          fb: "La moitié de la classe aura travaillé pour rien, et ce sont souvent les élèves les plus fragiles. La correction arrivera trop tard." },
        { k: 'D', v: 'eviter', t: 'Tu reproches à la classe de ne pas écouter et tu donnes l\'exercice à finir à la maison.',
          fb: "Le problème vient au moins autant de la consigne que de l'écoute. Renvoyer le travail à la maison creuse les écarts entre élèves." }
      ],
      grille: {
        valeurs: "Égalité d'accès aux apprentissages.",
        cadre: REF + ' (construire, mettre en œuvre et animer des situations d\'enseignement ; évaluer et ajuster).',
        immediat: 'Suspendre, faire reformuler, écrire la consigne avec un exemple, relancer.',
        moyen: 'Vérifier la compréhension avant chaque lancement d\'activité.',
        acteurs: 'La classe ; les collègues pour harmoniser les consignes.',
        prevention: 'Une consigne courte, écrite, avec un verbe d\'action et un critère de réussite.'
      },
      scene: {
        decor: 'salle_classe', type: 'confusion', cible: 7, groupe: [0, 3, 4, 7, 9, 11], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Monsieur, on doit faire quoi en fait ?', t: 1200 }],
        repliques: {
          A: { p: 'On s\'arrête. Qui peut reformuler la consigne ?', r: 'Ah, d\'accord !' },
          B: { p: 'Attends, je t\'explique à toi...', r: 'Et nous, on fait quoi ?' },
          C: { p: 'Continuez, on verra à la correction.', r: 'Mais on comprend rien...' },
          D: { p: 'Vous n\'écoutez jamais ! À finir chez vous.', r: 'C\'est pas juste...' }
        }
      }
    },

    {
      id: 'retards-en-cascade', cat: 'seance', titre: 'Retards en cascade en début de cours',
      tags: ['tous niveaux'], source: CREE,
      texte: "Ton cours a commencé depuis dix minutes. Trois élèves arrivent l'un après l'autre, sans billet de la vie scolaire. Chaque entrée coupe ton explication et fait rire la classe.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu accueilles chaque élève d'un geste sans interrompre le cours, tu notes les retards et tu appliques ce que prévoit le règlement intérieur, puis tu en reparles avec eux en fin d'heure.",
          fb: "Le cours continue pour tout le monde, et les retards ne passent pas inaperçus : ils sont notés et traités selon les règles connues de tous." },
        { k: 'B', v: 'eviter', t: 'Tu refuses de les laisser entrer et tu les laisses dans le couloir.',
          fb: "Un élève ne peut pas être laissé sans prise en charge : tu en restes responsable. S'il doit passer par la vie scolaire, il y est envoyé, pas abandonné dans le couloir." },
        { k: 'C', v: 'eviter', t: 'Tu t\'arrêtes à chaque entrée pour leur faire la morale devant la classe.',
          fb: "Trois arrêts, trois scènes : le cours est cassé et les retardataires ont un public. La discussion se fait en tête-à-tête." },
        { k: 'D', v: 'acceptable', t: 'Tu les fais entrer sans rien dire ni rien noter, pour ne pas perdre de temps.',
          fb: "Ne pas interrompre le cours est une bonne idée, mais les retards doivent être signalés : l'assiduité fait partie des obligations des élèves et la vie scolaire doit pouvoir suivre." }
      ],
      grille: {
        valeurs: 'Assiduité, respect du travail de chacun, équité.',
        cadre: "Obligation d'assiduité des élèves (article L511-1 du Code de l'éducation) ; règlement intérieur ; obligation de surveillance des élèves.",
        immediat: 'Accueil bref, sans casser le cours ; retards notés.',
        moyen: 'Échange en fin d\'heure ; information du CPE et du professeur principal si les retards se répètent.',
        acteurs: 'Vie scolaire, CPE, professeur principal, famille.',
        prevention: 'Un rituel de début de cours qui permet d\'intégrer un retardataire sans tout arrêter.'
      },
      scene: {
        decor: 'salle_classe', type: 'retard', groupe: [5, 11, 6], ambiance: 'calme',
        intro: [{ qui: 'prof', txt: 'Donc, comme je disais...', t: 200 }, { qui: 11, txt: 'Pardon m\'sieur...', t: 2700 }],
        repliques: {
          A: { p: 'Installez-vous, on en parle à la fin.', r: 'D\'accord.', qui: 6 },
          B: { p: 'Restez dehors !', r: 'On fait quoi dans le couloir ?', qui: 6 },
          C: { p: 'Encore toi ? Tu te crois où ?', r: 'Ouhhh !', qui: 4 },
          D: { p: '...', r: 'Tranquille, il dit rien.', qui: 6 }
        }
      }
    },

    {
      id: 'fin-trop-tot', cat: 'seance', titre: 'La séance se termine quinze minutes trop tôt',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu as terminé tout ce que tu avais prévu et il reste quinze minutes avant la sonnerie. Les élèves rangent déjà leurs affaires et commencent à discuter fort.",
      choix: [
        { k: 'A', v: 'pertinent', t: 'Tu lances une activité courte prévue à l\'avance : questions flash sur la séance, petit quiz de révision ou début de l\'exercice suivant.',
          fb: "Avoir toujours une ou deux activités de réserve permet de garder le rythme et de transformer un temps mort en temps utile." },
        { k: 'B', v: 'eviter', t: 'Tu les laisses discuter tranquillement jusqu\'à la sonnerie.',
          fb: "Quinze minutes sans cadre, c'est du temps d'apprentissage perdu, et le bruit monte vite. La classe retient que la fin du cours ne compte pas." },
        { k: 'C', v: 'eviter', t: 'Tu les laisses sortir un peu plus tôt.',
          fb: "Tu es responsable des élèves jusqu'à la fin de l'heure. Les faire sortir avant, c'est les laisser sans surveillance dans l'établissement." },
        { k: 'D', v: 'acceptable', t: 'Tu leur demandes de commencer leurs devoirs en silence.',
          fb: "Cela occupe la classe et garde le calme, mais sans accompagnement ce temps profite surtout aux élèves déjà autonomes." }
      ],
      grille: {
        valeurs: 'Continuité des apprentissages.',
        cadre: "Obligation de surveillance des élèves pendant tout le temps scolaire ; " + REF + '.',
        immediat: 'Lancer une activité de réserve.',
        moyen: 'Ajuster le minutage des préparations suivantes.',
        acteurs: 'La classe.',
        prevention: 'Toujours prévoir une ou deux activités « tampons » courtes.'
      },
      scene: {
        decor: 'salle_classe', type: 'classe', groupe: [1, 2, 7, 8], ambiance: 'agitation',
        intro: [{ qui: 'prof', txt: 'Bon... j\'ai fini plus tôt que prévu.', t: 300 }, { qui: 8, txt: 'On peut y aller ?', t: 2200 }],
        repliques: {
          A: { p: 'Questions flash ! Qui se souvient de...', r: 'Moi, moi !', qui: 2 },
          B: { p: 'Discutez, mais pas trop fort.', r: 'Ouais ouais...', qui: 8 },
          C: { p: 'Allez, filez.', r: 'Trop bien !', qui: 8 },
          D: { p: 'Commencez vos devoirs en silence.', r: 'J\'ai pas compris l\'exo...', qui: 7 }
        }
      }
    },

    {
      id: 'groupe-chaos', cat: 'seance', titre: 'Une activité de groupe tourne au chaos',
      tags: ['lycée', 'tous niveaux'], source: CREE,
      texte: "Tu as lancé un travail en groupes de quatre. Au bout de dix minutes, deux groupes ne font rien, dans un autre un seul élève travaille pendant que les autres discutent, et le volume sonore monte fort. Deux élèves ont sorti leur téléphone.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu arrêtes la classe, tu rappelles l'objectif et la production attendue, tu attribues un rôle à chacun (secrétaire, porte-parole, gardien du temps) et tu fixes un point d'étape dans dix minutes ; pour les téléphones, tu appliques le règlement intérieur aux deux élèves concernés.",
          fb: "Un travail de groupe tient quand l'objectif, la production et les rôles sont clairs. Les manquements se traitent individuellement, pas sur toute la classe." },
        { k: 'B', v: 'acceptable', t: 'Tu arrêtes le travail de groupe et tu reprends un cours dialogué classique.',
          fb: "Le calme revient, mais l'objectif de coopération est abandonné. C'est une solution de repli, à réserver si le climat l'impose, en retravaillant ensuite le format." },
        { k: 'C', v: 'eviter', t: 'Tu laisses faire : le bruit fait partie du travail de groupe.',
          fb: "Un certain bruit est normal, mais ici la plupart des élèves n'apprennent rien. Sans intervention, la situation ne fait que se dégrader." },
        { k: 'D', v: 'eviter', t: 'Tu confisques les téléphones de toute la classe et tu mets une retenue à tout le monde.',
          fb: "Les punitions collectives sont à proscrire : seuls les élèves en faute sont concernés, selon les règles du règlement intérieur." }
      ],
      grille: {
        valeurs: 'Coopération, équité, responsabilité individuelle.',
        cadre: REF + ' ; ' + PUN + ' ; ' + TEL + '.',
        immediat: 'Arrêt, rappel de l\'objectif, rôles, point d\'étape ; règle appliquée aux seuls élèves concernés.',
        moyen: 'Entraîner progressivement la classe aux règles du travail de groupe.',
        acteurs: 'La classe ; le CPE si les manquements se répètent.',
        prevention: 'Composer les groupes, définir rôles, durée et production attendue avant de lancer.'
      },
      scene: {
        decor: 'salle_classe', type: 'telephone', cible: 4, cible2: 9, groupe: [1, 2, 6, 7, 10], ambiance: 'agitation',
        intro: [{ qui: 'prof', txt: 'Ça avance, les groupes ?', t: 400 }, { qui: 2, txt: 'Lui il fait tout, nous on attend.', t: 2000 }],
        repliques: {
          A: { p: 'Stop. Un rôle chacun, point d\'étape dans 10 minutes.', r: 'Moi je suis le porte-parole !', qui: 2 },
          B: { p: 'On arrête les groupes, on reprend ensemble.', r: 'Ah, dommage...', qui: 2 },
          C: { p: 'Continuez, c\'est normal ce bruit.', r: 'Ouais, on continue !', qui: 7 },
          D: { p: 'Tous les téléphones ici, retenue générale !', r: 'Mais j\'ai rien fait moi !', qui: 2 }
        }
      }
    },

    {
      id: 'tp-produits-manges', cat: 'seance', titre: 'Des élèves ont mangé les produits destinés à la vente',
      tags: ['lycée pro', '1re bac pro', 'hôtellerie-restauration'], source: HR25,
      texte: "En fin de TP en 1re bac pro, tu découvres que des élèves ont mangé une partie des salades de fruits destinées à la vente à emporter du restaurant d'application. L'un d'eux rit : « Ça va, c'est juste quelques fruits. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais un point calme avec les élèves concernés : tu rappelles que ces produits sont destinés à des clients et achetés par l'établissement, tu fais le lien avec les règles d'hygiène et la déontologie du métier, puis tu informes le DDFPT et tu donnes une suite adaptée.",
          fb: "Le geste paraît anodin, mais il touche à des biens de l'établissement, à l'hygiène et à la relation client. Le relier au futur métier lui donne du sens pour les élèves." },
        { k: 'B', v: 'eviter', t: 'Tu en ris avec eux, ce n\'est pas bien grave.',
          fb: "Laisser passer, c'est banaliser un comportement qui serait une faute en entreprise. Le TP est justement le lieu pour apprendre ces règles." },
        { k: 'C', v: 'eviter', t: 'Tu mets zéro au TP à tout le groupe pour les punir.',
          fb: "Deux erreurs : la punition est collective, et une note ne doit pas sanctionner un comportement. La compétence professionnelle s'évalue à part." },
        { k: 'D', v: 'eviter', t: 'Tu exiges qu\'ils remboursent les fruits sur-le-champ.',
          fb: "Ce n'est pas une punition prévue par le règlement intérieur. Une réparation éducative peut se discuter, mais dans un cadre décidé par l'établissement." }
      ],
      grille: {
        valeurs: 'Respect des biens communs, probité, exigences professionnelles.',
        cadre: 'Règlement intérieur et règles de l\'atelier ; règles d\'hygiène du métier ; ' + PUN + '.',
        immediat: 'Nommer les faits, rappeler l\'enjeu professionnel, identifier les élèves concernés.',
        moyen: 'Informer le DDFPT et le CPE ; punition individualisée ou mesure éducative ; travail en classe sur la déontologie du métier.',
        acteurs: 'DDFPT, CPE, collègues de l\'atelier, familles.',
        prevention: 'Rappel des règles en début de TP, contrôle des productions en fin de séance.'
      },
      scene: {
        decor: 'cuisine', type: 'interpellation', cible: 3, groupe: [2, 4], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Ça va, c\'est juste quelques fruits !', t: 900 }],
        repliques: {
          A: { p: 'Ces produits sont pour des clients. En entreprise, ce serait une faute.', r: 'Ah... vu comme ça.' },
          B: { p: 'Haha, bon appétit !', r: 'On en reprend ?' },
          C: { p: 'Zéro pour tout le groupe !', r: 'Mais moi j\'ai rien mangé !', qui: 2 },
          D: { p: 'Vous me remboursez tout de suite.', r: 'J\'ai pas d\'argent sur moi...' }
        }
      }
    },

    {
      id: 'prof-telephone-emi', cat: 'seance', titre: 'Les élèves te reprochent d\'être sur ton téléphone',
      tags: ['collège', 'lycée'], source: DOC25,
      texte: "Pendant une séance d'éducation aux médias sur le temps d'écran, tu consultes plusieurs fois ton téléphone pour une raison personnelle. Un élève lance : « Vous nous dites de lâcher nos portables, et vous êtes dessus ! »",
      choix: [
        { k: 'A', v: 'pertinent', t: 'Tu reconnais simplement la contradiction, tu ranges ton téléphone et tu t\'en sers comme exemple pour la discussion.',
          fb: "L'élève a raison, et le reconnaître renforce ta crédibilité. Transformer la remarque en exemple sert directement l'objectif de la séance." },
        { k: 'B', v: 'acceptable', t: 'Tu expliques que l\'interdiction concerne les élèves, pas les adultes.',
          fb: "C'est exact juridiquement, mais la question posée est celle de l'exemplarité. La réponse est vraie et manque pourtant l'essentiel." },
        { k: 'C', v: 'eviter', t: 'Tu punis l\'élève pour insolence.',
          fb: "La remarque est fondée et formulée sans grossièreté. La punir donnerait le sentiment d'une règle à deux vitesses." },
        { k: 'D', v: 'eviter', t: 'Tu continues comme si de rien n\'était.',
          fb: "Ignorer la remarque affaiblit tout le message de la séance sur les écrans." }
      ],
      grille: {
        valeurs: 'Exemplarité, cohérence entre le discours et les actes.',
        cadre: REF + " (agir en éducateur responsable et selon des principes éthiques) ; éducation aux médias et à l'information.",
        immediat: 'Reconnaître, ranger le téléphone, en faire un objet de réflexion.',
        moyen: 'Limiter pour soi l\'usage du téléphone en classe aux besoins professionnels.',
        acteurs: 'Professeur documentaliste pour la séance d\'EMI.',
        prevention: 'Téléphone personnel rangé pendant les cours.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 2, profTel: true, groupe: [1, 3], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'Vous nous dites de lâcher nos portables, et vous êtes dessus !', t: 1200 }],
        repliques: {
          A: { p: 'Tu as raison. Je le range, et parlons-en.', r: 'Ah, respect.' },
          B: { p: 'L\'interdiction, c\'est pour les élèves.', r: 'C\'est facile...' },
          C: { p: 'Insolent ! Tu auras une punition.', r: 'Mais c\'est vrai ce que je dis !' },
          D: { p: '...', r: 'Il répond même pas.' }
        }
      }
    },

    {
      id: 'remplacement-pied-leve', cat: 'seance', titre: 'Remplacement au pied levé, sans consignes',
      tags: ['tous niveaux'], source: CREE,
      texte: "La vie scolaire te demande de prendre en charge, sur ton heure libre, la classe d'un collègue absent. Aucune consigne n'a été laissée. Les élèves te disent : « D'habitude, quand il n'y a pas de travail, on peut partir. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu gardes les élèves, tu fais l'appel, tu proposes un travail utile (révision, méthodologie, lecture, exercice transversal) et tu laisses au collègue un mot sur ce qui a été fait.",
          fb: "La continuité du service est assurée : les élèves sont surveillés, l'heure est utile et le collègue sait où en est sa classe." },
        { k: 'B', v: 'eviter', t: 'Tu les laisses partir, puisque c\'est l\'habitude.',
          fb: "Ce n'est pas au professeur de libérer une classe : les élèves te sont confiés et doivent rester sous surveillance." },
        { k: 'C', v: 'acceptable', t: 'Tu fais l\'appel et tu les laisses s\'occuper comme ils veulent, en surveillant.',
          fb: "La sécurité est assurée et les absences notées, mais l'heure n'apporte rien aux élèves." },
        { k: 'D', v: 'eviter', t: 'Tu les emmènes dans la cour pour qu\'ils prennent l\'air.',
          fb: "Un déplacement non prévu, hors de la salle et sans organisation avec la vie scolaire, pose un vrai problème de surveillance." }
      ],
      grille: {
        valeurs: 'Continuité du service public, sécurité des élèves.',
        cadre: "Obligation de surveillance des élèves confiés ; obligation d'assiduité (appel et signalement des absences).",
        immediat: 'Appel, travail, présence active.',
        moyen: 'Transmission au collègue et à la vie scolaire.',
        acteurs: 'Vie scolaire, collègue absent, CPE.',
        prevention: 'Garder en réserve une activité « clé en main » adaptable à n\'importe quelle classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 4, groupe: [3, 5, 10], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'D\'habitude, sans travail, on peut partir.', t: 1000 }],
        repliques: {
          A: { p: 'On fait l\'appel, et j\'ai un travail pour vous.', r: 'Bon... d\'accord.' },
          B: { p: 'Bon, allez-y.', r: 'Trop bien !' },
          C: { p: 'Faites ce que vous voulez, mais calmement.', r: 'On joue aux cartes ?' },
          D: { p: 'Allez, on descend dans la cour.', r: 'Ouais, récré !' }
        }
      }
    },

    {
      id: 'petition-intervenant', cat: 'seance', titre: 'Un intervenant fait signer une pétition aux élèves',
      tags: ['lycée pro'], source: HR25,
      texte: "Dans le cadre du projet de développement durable de l'établissement, le représentant d'une association de protection de l'environnement intervient auprès de ta classe. À la fin, il propose aux élèves de signer une pétition, qu'il compte aussi faire circuler à l'entrée de la cantine.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le remercies pour son intervention, tu lui rappelles qu'il ne peut pas faire signer de pétition ni mener d'action militante auprès des élèves dans l'établissement, et tu en informes le chef d'établissement.",
          fb: "Un intervenant extérieur agit sous la responsabilité du chef d'établissement et doit respecter la neutralité du service public. Éduquer à l'environnement, oui ; recruter des signatures, non." },
        { k: 'B', v: 'eviter', t: 'Tu laisses faire : la cause est bonne et les élèves sont libres de signer.',
          fb: "La qualité de la cause ne change rien : l'école n'est pas un lieu de propagande, même pour une cause consensuelle." },
        { k: 'C', v: 'eviter', t: 'Tu signes toi-même la pétition devant les élèves pour montrer l\'exemple.',
          fb: "En tant qu'agent public, tu es tenu à la neutralité : afficher ton engagement devant les élèves l'enfreint." },
        { k: 'D', v: 'eviter', t: 'Tu lui demandes de ne faire signer que les élèves majeurs.',
          fb: "L'âge des élèves n'est pas la question : c'est la sollicitation militante dans l'établissement qui pose problème." }
      ],
      grille: {
        valeurs: 'Neutralité du service public, liberté de conscience des élèves, éducation au développement durable sans militantisme.',
        cadre: "Neutralité du service public de l'éducation ; intervenants extérieurs placés sous la responsabilité du chef d'établissement ; obligation de neutralité des agents publics (Code général de la fonction publique).",
        immediat: 'Interrompre poliment la collecte et rappeler le cadre.',
        moyen: 'Informer le chef d\'établissement et le référent du projet ; préciser le cadre des prochaines interventions.',
        acteurs: 'Chef d\'établissement, référent développement durable, éco-délégués.',
        prevention: 'Préparer chaque intervention extérieure en amont : contenu, déroulé, règles à respecter.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', visiteur: { x: 62, y: 24 }, cible: 3, ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Signez notre pétition, c\'est important !', t: 800 }],
        repliques: {
          A: { p: 'Merci pour l\'intervention, mais pas de pétition ici.', r: 'Je comprends, d\'accord.', qui: 'visiteur' },
          B: { p: 'Allez-y, signez si vous voulez.', r: 'Je signe, moi !' },
          C: { p: 'Je signe le premier !', r: 'Ah, le prof est militant ?' },
          D: { p: 'Seulement les majeurs, d\'accord ?', r: 'Et nous, on peut pas ?' }
        }
      }
    },

    // =============== GESTION DE CLASSE ET POSTURE ===============
    {
      id: 'eleve-filme', cat: 'gestion', titre: 'Un élève filme le cours avec son téléphone',
      tags: ['lycée'], source: CREE,
      texte: "En plein cours, tu remarques qu'un élève tient son téléphone dirigé vers toi : il semble te filmer. Quelques élèves rient.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lui demandes calmement d'arrêter et de te remettre le téléphone comme le prévoit le règlement intérieur, tu poursuis le cours, puis tu le reçois en fin d'heure et tu informes le CPE ; si la vidéo a pu être diffusée, le chef d'établissement est saisi.",
          fb: "Le calme évite de donner un spectacle. La confiscation suit les règles de l'établissement, et une éventuelle diffusion est traitée par la direction, qui peut aussi te protéger." },
        { k: 'B', v: 'eviter', t: 'Tu prends le téléphone et tu fouilles son contenu pour supprimer la vidéo.',
          fb: "Tu n'as pas à consulter le contenu du téléphone d'un élève. La confiscation éventuelle se fait selon le règlement intérieur, sans fouille." },
        { k: 'C', v: 'eviter', t: 'Tu ignores : ce n\'est pas bien grave.',
          fb: "Filmer un adulte sans son accord porte atteinte à son droit à l'image, et l'usage du téléphone est interdit aux élèves. Laisser passer, c'est risquer une diffusion." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes simplement de ranger son téléphone.',
          fb: "Cela arrête la scène, mais sans suite : rien ne dit qu'une vidéo n'a pas déjà été enregistrée ou partagée." }
      ],
      grille: {
        valeurs: 'Respect de la vie privée et du droit à l\'image, respect dû aux personnels.',
        cadre: TEL + " ; droit à l'image (article 9 du Code civil) ; protection fonctionnelle, accordable sans demande quand les faits sont établis (plan de décembre 2024).",
        immediat: 'Rester calme, faire cesser, appliquer le règlement intérieur.',
        moyen: 'Entretien, CPE, famille ; vérifier une éventuelle diffusion et la signaler.',
        acteurs: 'CPE, chef d\'établissement, famille.',
        prevention: 'Faire respecter le dispositif de rangement des téléphones dès l\'entrée en classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'telephone', cible: 9, groupe: [8, 10, 3], ambiance: 'bavardage',
        intro: [{ qui: 8, txt: 'Hé, il filme le prof !', t: 1100 }],
        repliques: {
          A: { p: 'Tu arrêtes et tu me donnes ce téléphone, on en parle après.', r: 'OK, OK...' },
          B: { p: 'Donne ! Je regarde ce que tu as filmé.', r: 'Vous avez pas le droit !' },
          C: { p: '...', r: 'Trop drôle, je la poste.' },
          D: { p: 'Range ton téléphone.', r: 'C\'est bon, c\'est enregistré.' }
        }
      }
    },

    {
      id: 'insolence', cat: 'gestion', titre: 'Un élève te répond de manière insolente',
      tags: ['tous niveaux'], source: CREE,
      texte: "Tu demandes à un élève de se mettre au travail. Il répond devant toute la classe : « Vous me saoulez, je fais ce que je veux. » La classe attend ta réaction.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu gardes ton calme, tu signifies brièvement que ce ton n'est pas acceptable et que vous en parlerez en fin d'heure, puis tu relances le cours ; en fin d'heure, entretien individuel et punition adaptée prévue par le règlement intérieur.",
          fb: "Tu refuses le rapport de force en public sans laisser passer l'insolence. La suite se règle en tête-à-tête, avec une réponse proportionnée." },
        { k: 'B', v: 'eviter', t: 'Tu lui réponds sur le même ton pour le remettre à sa place devant la classe.',
          fb: "L'escalade donne un spectacle à la classe et peut te placer en faute. L'autorité ne se gagne pas par la surenchère." },
        { k: 'C', v: 'eviter', t: 'Tu fais comme si tu n\'avais rien entendu.',
          fb: "La classe a entendu. Ignorer l'insolence revient à l'accepter, et la prochaine sera plus forte." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'exclus immédiatement du cours, sans autre suite.',
          fb: "L'exclusion ponctuelle est possible mais doit rester exceptionnelle, avec prise en charge et information écrite. Sans échange ensuite, rien n'est réglé." }
      ],
      grille: {
        valeurs: 'Respect mutuel, autorité légitime du professeur.',
        cadre: PUN + " ; exclusion ponctuelle de cours exceptionnelle, avec prise en charge et information écrite au CPE et au chef d'établissement.",
        immediat: 'Calme, phrase courte et ferme, reprise du cours.',
        moyen: 'Entretien en fin d\'heure, punition adaptée, lien avec le CPE et le professeur principal si cela se répète.',
        acteurs: 'CPE, professeur principal, famille.',
        prevention: 'Interventions discrètes et rapprochées plutôt que des interpellations à distance devant la classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 8, colere: true, groupe: [7, 9, 2], ambiance: 'silence_tendu',
        intro: [{ qui: 'prof', txt: 'Au travail, s\'il te plaît.', t: 300 }, { qui: 'cible', txt: 'Vous me saoulez, je fais ce que je veux.', t: 1600 }],
        repliques: {
          A: { p: 'Ce ton n\'est pas acceptable. On en parle à la fin.', r: '... d\'accord.' },
          B: { p: 'C\'est toi qui me saoules !', r: 'Ouhhh ! Clash !', qui: 9 },
          C: { p: '...', r: 'Vous voyez, il dit rien.' },
          D: { p: 'Dehors !', r: 'Avec plaisir.' }
        }
      }
    },

    {
      id: 'insultes-bousculade', cat: 'gestion', titre: 'Deux élèves s\'insultent et se bousculent',
      tags: ['tous niveaux'], source: CREE,
      texte: "Deux élèves s'insultent pendant le cours. Le ton monte, l'un se lève et pousse l'autre. Le reste de la classe crie.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu interviens fermement par la voix, tu sépares les élèves sans t'exposer inutilement, tu fais prévenir la vie scolaire par un délégué, puis tu rédiges un rapport d'incident.",
          fb: "Protéger d'abord, sans laisser la classe seule. Les violences entre élèves doivent ensuite être signalées : la direction doit engager une procédure disciplinaire en cas d'acte grave." },
        { k: 'B', v: 'eviter', t: 'Tu sors chercher de l\'aide en laissant la classe seule.',
          fb: "Tu restes responsable de tous les élèves : quitter la salle au plus fort de la tension, c'est laisser la situation sans adulte." },
        { k: 'C', v: 'eviter', t: 'Tu les laisses régler ça entre eux, ils vont se calmer.',
          fb: "Une bousculade peut dégénérer très vite. Ne pas intervenir, c'est manquer à ton devoir de protection." },
        { k: 'D', v: 'acceptable', t: 'Tu sépares les élèves et tu reprends le cours sans rien signaler.',
          fb: "La réaction immédiate est la bonne, mais un acte de violence doit être signalé pour qu'une suite éducative et disciplinaire soit donnée." }
      ],
      grille: {
        valeurs: 'Sécurité, respect de l\'intégrité physique, refus de la violence.',
        cadre: "Obligation de surveillance et de protection des élèves ; procédure disciplinaire obligatoire en cas d'acte grave envers un élève (article R421-10 du Code de l'éducation).",
        immediat: 'Voix ferme, séparation, alerte de la vie scolaire sans quitter la classe.',
        moyen: 'Rapport d\'incident, entretien avec chacun, médiation, information des familles.',
        acteurs: 'Vie scolaire, CPE, chef d\'établissement, infirmier si blessure, familles.',
        prevention: 'Repérer les tensions entre élèves, plan de classe.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5, 9, 10], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: 'Répète un peu pour voir !', t: 600 }, { qui: 'cible2', txt: 'Bouge de là !', t: 1900 }],
        repliques: {
          A: { p: 'STOP ! Vous vous séparez. Yanis, va chercher la vie scolaire.', r: '...', qui: 'cible' },
          B: { p: 'Je vais chercher quelqu\'un !', r: 'Il est parti !', qui: 9 },
          C: { p: 'Calmez-vous tout seuls.', r: 'Baston ! Baston !', qui: 9 },
          D: { p: 'Asseyez-vous, on reprend.', r: 'On va se retrouver dehors...', qui: 'cible2' }
        }
      }
    },

    {
      id: 'classe-voisine', cat: 'gestion', titre: 'Ton collègue semble en difficulté dans la classe voisine',
      tags: ['tous niveaux'], source: COIF24,
      texte: "Pendant ton cours, tu entends un brouhaha très important dans la classe voisine : des cris, une chaise qui tombe. Tu sais que ton collègue, nouvellement titulaire, a souvent des difficultés avec cette classe.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu donnes une consigne à ta classe, tu laisses ta porte ouverte, tu passes quelques secondes chez ton collègue pour proposer ton aide (ta présence suffit souvent à faire baisser le volume), tu préviens la vie scolaire si besoin, et plus tard tu lui proposes d'en parler.",
          fb: "Tu restes responsable de ta classe, tout en montrant que l'équipe est solidaire. L'échange avec le collègue ensuite, sans jugement, compte autant que l'intervention." },
        { k: 'B', v: 'eviter', t: 'Tu ne fais rien : chacun gère sa classe.',
          fb: "Des cris et une chaise qui tombe peuvent signaler un danger. L'indifférence laisse un collègue et des élèves en difficulté." },
        { k: 'C', v: 'eviter', t: "Tu entres et tu reprends toi-même la classe en main devant ton collègue, en le contredisant.",
          fb: "Tu calmes peut-être la classe ce jour-là, mais tu désavoues ton collègue devant ses élèves : son autorité en sortira encore plus fragile." },
        { k: 'D', v: 'acceptable', t: 'Tu préviens la vie scolaire sans quitter ta classe.',
          fb: "C'est un bon réflexe de sécurité, mais l'accompagnement du collègue manque : il a aussi besoin du soutien de l'équipe." }
      ],
      grille: {
        valeurs: 'Solidarité professionnelle, sécurité des élèves.',
        cadre: REF + " (coopérer au sein d'une équipe) ; obligation de surveillance de ta propre classe.",
        immediat: 'Consigne à ta classe, aide brève et discrète, vie scolaire si nécessaire.',
        moyen: 'Proposer un échange, partager des outils, orienter vers le tuteur ou les formateurs.',
        acteurs: 'Vie scolaire, CPE, collègue, chef d\'établissement si la situation se répète.',
        prevention: 'Travail d\'équipe sur la classe (équipe pédagogique, professeur principal).'
      },
      scene: {
        decor: 'salle_classe', type: 'voisin', groupe: [5, 11, 4], ambiance: 'agitation', calmeSiEchec: true,
        intro: [{ qui: 5, txt: 'C\'est quoi ce bruit à côté ?', t: 1400 }],
        repliques: {
          A: { p: 'Exercice 3. Je reviens tout de suite, la porte reste ouverte.', r: 'D\'accord.', qui: 5 },
          B: { p: 'Ce n\'est pas notre problème.', r: 'Ça crie fort quand même...', qui: 5 },
          C: { p: 'Je vais leur montrer, moi.', r: 'Le prof d\'à côté va pas aimer...', qui: 11 },
          D: { p: 'Je préviens la vie scolaire.', r: 'OK.', qui: 5 }
        }
      }
    },

    {
      id: 'groupe-whatsapp', cat: 'gestion', titre: 'Les élèves proposent un groupe WhatsApp avec toi',
      tags: ['tous niveaux'], source: BAC3,
      texte: "Des élèves te proposent de créer un groupe WhatsApp avec toute la classe « pour poser des questions sur les devoirs ».",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu refuses gentiment, tu expliques pourquoi et tu leur indiques les outils de l'établissement (ENT, messagerie) pour te contacter.",
          fb: "L'intention des élèves est bonne, mais une messagerie personnelle mélange vie privée et vie professionnelle et expose des données personnelles. Les outils institutionnels sont faits pour cela." },
        { k: 'B', v: 'eviter', t: 'Tu acceptes : c\'est pratique et ça crée du lien.',
          fb: "Ton numéro personnel circule, les échanges échappent à tout cadre et tu deviens responsable de ce qui s'y dit." },
        { k: 'C', v: 'eviter', t: 'Tu acceptes, mais en ne répondant qu\'en semaine.',
          fb: "Limiter les horaires ne règle ni la question des données personnelles, ni celle de la distance professionnelle." },
        { k: 'D', v: 'eviter', t: 'Tu acceptes et tu nommes un élève administrateur du groupe.',
          fb: "Déléguer l'administration à un élève n'enlève rien au problème et peut l'aggraver : tu n'as plus la main sur les contenus." }
      ],
      grille: {
        valeurs: 'Distance professionnelle, protection des données personnelles.',
        cadre: 'Protection des données personnelles (RGPD) ; usage des outils numériques institutionnels (ENT) ; obligations déontologiques de l\'agent public.',
        immediat: 'Refus expliqué et proposition d\'un canal officiel.',
        moyen: 'Rappeler en classe les règles de communication avec les enseignants.',
        acteurs: 'Référent numérique, chef d\'établissement.',
        prevention: 'Annoncer dès la rentrée les canaux de communication officiels.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, groupe: [0, 2], ambiance: 'bavardage', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'On fait un groupe WhatsApp avec vous ?', t: 900 }],
        repliques: {
          A: { p: 'Non, mais écrivez-moi par l\'ENT, je réponds.', r: 'OK, ça marche.' },
          B: { p: 'Bonne idée, voilà mon numéro !', r: 'Trop bien, on va vous envoyer des mèmes.' },
          C: { p: 'D\'accord, mais seulement en semaine.', r: 'Même le dimanche soir ?' },
          D: { p: 'D\'accord, Inès sera administratrice.', r: 'Je peux virer des gens ?', qui: 0 }
        }
      }
    },

    {
      id: 'refus-balayer', cat: 'gestion', titre: 'Un élève refuse de balayer : « c\'est un truc de fille »',
      tags: ['lycée pro', 'hôtellerie-restauration'], source: HR25,
      texte: "En fin de TP, tu demandes à chaque élève de participer au nettoyage de son poste. Un élève refuse de balayer et lance à une camarade : « Fais-le, toi, c'est un truc de fille. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu réagis tout de suite : les tâches sont les mêmes pour tous et font partie du métier, et les propos sexistes ne sont pas acceptables. L'élève balaie son poste, et tu reprends ensuite la discussion en entretien et avec le CPE.",
          fb: "Tu traites à la fois le refus de la tâche et le stéréotype. L'élève fait ce qui lui revient, et le propos sexiste ne passe pas inaperçu." },
        { k: 'B', v: 'eviter', t: 'Tu demandes à la camarade de le faire, pour gagner du temps.',
          fb: "C'est valider le stéréotype et faire payer la camarade. Le message envoyé à toute la classe est désastreux." },
        { k: 'C', v: 'eviter', t: 'Tu balaies toi-même pour éviter le conflit.',
          fb: "Le refus et le propos sexiste restent sans réponse, et l'élève apprend que refuser fonctionne." },
        { k: 'D', v: 'acceptable', t: 'Tu lui donnes une punition, sans lui expliquer pourquoi.',
          fb: "Réagir est justifié, mais sans explication l'élève ne comprend pas ce qui pose problème dans ses propos." }
      ],
      grille: {
        valeurs: 'Égalité entre les filles et les garçons, lutte contre le sexisme, respect.',
        cadre: "Mission de l'école de favoriser l'égalité entre les femmes et les hommes (article L121-1 du Code de l'éducation) ; règlement intérieur ; règles d'hygiène du métier.",
        immediat: 'Recadrage immédiat, tâche réalisée par l\'élève.',
        moyen: 'Entretien, CPE ; travail en classe sur les stéréotypes liés aux métiers.',
        acteurs: 'CPE, référent égalité filles-garçons, professeur principal.',
        prevention: 'Planning de nettoyage tournant, affiché et identique pour tous.'
      },
      scene: {
        decor: 'cuisine', type: 'interpellation', cible: 2, cible2: 3, groupe: [1, 4], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Fais-le, toi, c\'est un truc de fille.', t: 900 }],
        repliques: {
          A: { p: 'Même tâche pour tous. Et ce genre de propos, non.', r: 'Bon... je balaie.' },
          B: { p: 'Tu peux le faire à sa place ?', r: 'Pourquoi moi ?', qui: 'cible2' },
          C: { p: 'Laisse, je m\'en occupe.', r: 'Merci m\'sieur !' },
          D: { p: 'Une heure de retenue.', r: 'Mais pourquoi ?' }
        }
      }
    },

    {
      id: 'cadeau-journal', cat: 'gestion', titre: 'Un journal te propose un cadeau',
      tags: ['tous niveaux'], source: BAC3,
      texte: "Un journal régional te propose un cadeau personnel, une tablette, si ta classe souscrit des abonnements dans le cadre d'un projet presse.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu refuses le cadeau, tu en informes ton chef d'établissement, et si le projet presse a un intérêt pédagogique, tu le mènes dans un cadre transparent, sans contrepartie personnelle.",
          fb: "Un avantage personnel lié à une décision prise pour les élèves crée un conflit d'intérêts. Informer la direction protège aussi tes collègues, qui pourraient être sollicités." },
        { k: 'B', v: 'eviter', t: 'Tu acceptes : la tablette te servira aussi en classe.',
          fb: "L'usage prévu ne change rien : tu recevrais un avantage personnel en échange d'une décision qui engage les familles." },
        { k: 'C', v: 'eviter', t: 'Tu acceptes et tu prêtes la tablette à la classe.',
          fb: "L'intention est généreuse, mais c'est toujours toi qui reçois le cadeau en échange des abonnements." },
        { k: 'D', v: 'acceptable', t: 'Tu refuses, sans en parler à personne.',
          fb: "Le refus est la bonne décision, mais en informer la direction permet d'encadrer la démarche de ce journal auprès des autres collègues." }
      ],
      grille: {
        valeurs: 'Probité, intégrité, désintéressement.',
        cadre: 'Obligations déontologiques de l\'agent public : dignité, impartialité, intégrité, probité, prévention des conflits d\'intérêts (Code général de la fonction publique).',
        immediat: 'Refuser le cadeau.',
        moyen: 'Informer la direction ; si besoin, monter le projet presse dans un cadre institutionnel.',
        acteurs: 'Chef d\'établissement, professeur documentaliste.',
        prevention: 'Connaître les règles de déontologie et demander conseil en cas de doute.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Une tablette pour vous si la classe s\'abonne !', t: 700 }],
        repliques: {
          A: { p: 'Non merci. J\'en parlerai à la direction.', r: 'Je comprends.', qui: 'visiteur' },
          B: { p: 'Avec plaisir !', r: 'Parfait, je vous envoie les bons.', qui: 'visiteur' },
          C: { p: 'D\'accord, je la prêterai aux élèves.', r: 'Marché conclu !', qui: 'visiteur' },
          D: { p: 'Non merci.', r: 'Je vais voir vos collègues alors.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'opinions-politiques', cat: 'gestion', titre: 'Les élèves te demandent tes opinions politiques',
      tags: ['lycée'], source: BAC3,
      texte: "À l'approche d'une élection, des élèves te demandent pour qui tu vas voter et ce que tu penses d'un candidat en particulier.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu expliques que, comme professeur, tu es tenu à la neutralité et que tu ne donneras pas ton avis, puis tu proposes de travailler sur le fonctionnement des élections et la lecture critique des programmes à partir de sources variées.",
          fb: "La neutralité protège la liberté de conscience des élèves. En proposant un travail sur les élections, tu transformes la curiosité en occasion d'apprendre." },
        { k: 'B', v: 'eviter', t: 'Tu donnes ton avis honnêtement : ils méritent ta franchise.',
          fb: "Ta parole a un poids particulier devant des élèves. Exprimer une opinion politique en classe enfreint ton obligation de neutralité." },
        { k: 'C', v: 'acceptable', t: 'Tu refuses sèchement de répondre et tu passes à autre chose.',
          fb: "La neutralité est respectée, mais l'occasion de faire comprendre pourquoi, et de travailler sur la citoyenneté, est manquée." },
        { k: 'D', v: 'eviter', t: 'Tu donnes ton avis en précisant que c\'est « juste ton opinion personnelle ».',
          fb: "La précaution ne change rien : dans ta fonction, ton opinion n'est jamais perçue comme simplement personnelle." }
      ],
      grille: {
        valeurs: 'Neutralité du service public, liberté de conscience des élèves, esprit critique.',
        cadre: "Obligation de neutralité des agents publics (Code général de la fonction publique) ; " + REF + ' (agir en éducateur responsable et selon des principes éthiques).',
        immediat: 'Expliquer la neutralité sans fermer la discussion.',
        moyen: 'Séquence sur les élections, avec le collègue d\'EMC ou le professeur documentaliste.',
        acteurs: 'Collègues d\'histoire-géographie et d\'EMC, professeur documentaliste.',
        prevention: 'Anticiper les périodes électorales, où ces questions reviennent.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 0, groupe: [1, 6], ambiance: 'bavardage', travail: false, calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'Vous allez voter pour qui, vous ?', t: 900 }],
        repliques: {
          A: { p: 'Je suis tenu à la neutralité. Mais étudions les élections ensemble.', r: 'Ah, ça peut être intéressant.' },
          B: { p: 'Franchement, je vote pour...', r: 'Ah ouais ? Mes parents détestent.', qui: 1 },
          C: { p: 'Ça ne vous regarde pas.', r: 'Pfff...' },
          D: { p: 'C\'est juste mon avis, mais...', r: 'Donc il faut voter pour lui ?' }
        }
      }
    },

    {
      id: 'dort-lundi', cat: 'gestion', titre: 'Un élève dort en cours chaque lundi matin',
      tags: ['tous niveaux'], source: CREE,
      texte: "Chaque lundi matin, un élève s'endort sur sa table dès le début du cours. Quand tu le réveilles, il s'excuse, l'air épuisé.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le réveilles discrètement et tu le remets au travail sans le mettre en difficulté devant la classe, puis tu échanges avec lui en fin d'heure et tu partages ton observation avec le professeur principal et le CPE.",
          fb: "Un sommeil répété est un signal à prendre au sérieux : fatigue, travail le week-end, difficultés à la maison... C'est en équipe qu'on peut comprendre et aider." },
        { k: 'B', v: 'eviter', t: 'Tu le laisses dormir : il ne dérange personne.',
          fb: "L'élève perd ses cours chaque semaine, et un possible signal de difficulté reste sans réponse." },
        { k: 'C', v: 'eviter', t: 'Tu le réveilles brusquement devant la classe pour l\'exemple.',
          fb: "L'humiliation n'aide pas l'élève et ne dit rien sur la cause de sa fatigue." },
        { k: 'D', v: 'acceptable', t: 'Tu le réveilles et tu mets un mot dans le carnet pour informer la famille.',
          fb: "Informer la famille est utile, mais il manque l'échange avec l'élève et le partage avec l'équipe pour comprendre ce qui se passe." }
      ],
      grille: {
        valeurs: 'Bien-être de l\'élève, droit à l\'éducation.',
        cadre: "Vigilance de tous les personnels face aux signes de mal-être ; si un danger apparaît, procédure de protection de l'enfance (information préoccupante).",
        immediat: 'Réveil discret, remise au travail.',
        moyen: 'Entretien, professeur principal, CPE, infirmier ou assistant social si besoin, famille.',
        acteurs: 'Professeur principal, CPE, infirmier, assistant social, famille.',
        prevention: 'Être attentif aux signaux faibles et les partager en équipe.'
      },
      scene: {
        decor: 'salle_classe', type: 'dormeur', cible: 7, groupe: [6, 8], ambiance: 'calme',
        intro: [{ qui: 6, txt: 'Il dort encore, m\'sieur.', t: 1200 }],
        repliques: {
          A: { p: 'On se réveille doucement. On en parle à la fin ?', r: 'Oui... pardon.' },
          B: { p: 'Laissez-le dormir.', r: 'Moi aussi je peux dormir ?', qui: 8 },
          C: { p: 'DEBOUT ! On n\'est pas à l\'hôtel ici !', r: 'Hahaha !', qui: 8 },
          D: { p: 'Je mets un mot à tes parents.', r: '... d\'accord.' }
        }
      }
    },

    {
      id: 'photo-modele-soin', cat: 'gestion', titre: 'Un élève photographie le modèle d\'un autre binôme',
      tags: ['lycée pro', 'esthétique', 'coiffure'], source: BAC3,
      texte: "En atelier, pendant un soin réalisé sur un modèle (une personne extérieure venue se faire soigner), tu vois un élève photographier discrètement le modèle d'un autre binôme.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu interviens tout de suite : tu demandes à l'élève de supprimer la photo devant toi, sans manipuler toi-même son téléphone, tu rappelles le droit à l'image et le respect dû aux clients, tu t'excuses auprès du modèle et tu informes le CPE et le DDFPT.",
          fb: "Le modèle est une cliente : son image lui appartient. Intervenir immédiatement évite une diffusion, et le lien avec la déontologie du métier donne du sens à la règle." },
        { k: 'B', v: 'acceptable', t: 'Tu attends la fin de la séance pour en parler à l\'élève.',
          fb: "La discrétion préserve le déroulement du soin, mais pendant ce temps la photo peut déjà être partagée." },
        { k: 'C', v: 'eviter', t: 'Tu prends le téléphone et tu supprimes toi-même la photo.',
          fb: "Tu n'as pas à manipuler ni consulter le téléphone d'un élève. C'est à lui de supprimer la photo, devant toi." },
        { k: 'D', v: 'eviter', t: 'Tu ne dis rien : c\'est peut-être pour son book professionnel.',
          fb: "Même pour un book, une photo de client exige son accord. Ne rien dire, c'est laisser une atteinte à la vie privée." }
      ],
      grille: {
        valeurs: 'Respect de la personne, de sa vie privée et de son image ; déontologie professionnelle.',
        cadre: "Droit à l'image (article 9 du Code civil) ; " + TEL + " ; règlement de l'atelier.",
        immediat: 'Faire supprimer la photo, s\'excuser auprès du modèle.',
        moyen: 'Entretien, CPE, famille ; séance sur la déontologie et la confidentialité du métier.',
        acteurs: 'CPE, DDFPT, direction, famille.',
        prevention: 'Règles claires sur les photos en atelier : uniquement avec l\'accord écrit du modèle.'
      },
      scene: {
        decor: 'salon', type: 'telephone', cible: 4, groupe: [5, 3], ambiance: 'calme',
        intro: [{ qui: 5, txt: 'Hé, tu prends ma cliente en photo ?', t: 1200 }],
        repliques: {
          A: { p: 'Tu supprimes cette photo devant moi, maintenant.', r: 'OK... c\'est supprimé.' },
          B: { p: 'On en reparle à la fin.', r: 'Déjà envoyée...' },
          C: { p: 'Donne, je supprime moi-même.', r: 'C\'est mon téléphone !' },
          D: { p: '...', r: 'Je la mets sur mon compte.' }
        }
      }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
