// Fiches de cours. Contenu tiré de docs/veille-reglementaire.md (vérifié le 1er décembre 2026).
// Chaque fiche va du plus simple au plus précis : l'essentiel, un schéma si utile, les listes, puis ce qui reste à vérifier.
// Elles couvrent tout le second degré : collège, lycée général et technologique, lycée professionnel, enseignement adapté.

const COURS_MAJ = 'décembre 2026';

const COURS = [
  {
    id: 'etablissements', titre: 'Les établissements',
    essentiel: "Après l'école primaire, l'élève va au collège (4 ans), puis au lycée : général et technologique, professionnel ou d'enseignement adapté. Collèges et lycées publics sont des EPLE : ils ont un chef d'établissement, un budget et un conseil d'administration.",
    visuel: 'etablissements',
    sections: [
      { t: 'Qui fait quoi', l: [
        "L'État : programmes, diplômes, recrutement et salaire des enseignants et des personnels d'éducation.",
        'Le département : bâtiments, équipement, cantine et agents des collèges.',
        'La région : la même chose pour les lycées.'
      ] },
      { t: 'Au collège', l: [
        'De la 6e à la 3e, avec le diplôme national du brevet en fin de 3e.',
        "SEGPA : section d'enseignement général et professionnel adapté, pour des élèves en grande difficulté scolaire durable.",
        "ULIS : dispositif pour des élèves en situation de handicap (notification de la MDPH). Ils sont inscrits dans une classe et rejoignent l'ULIS pour certains temps.",
        'UPE2A : unité pour les élèves allophones nouvellement arrivés.'
      ] },
      { t: 'Au lycée', l: [
        "Lycée général et technologique (LGT) : 2nde générale et technologique, puis 1re et terminale ; bac général ou technologique.",
        'Lycée professionnel (LP) : CAP en 2 ans ou bac professionnel en 3 ans (2nde par famille de métiers, puis une spécialité), avec des périodes en entreprise (PFMP).',
        'Lycée polyvalent : réunit plusieurs voies dans un même établissement.',
        "Lycée des métiers : label donné à un lycée organisé autour d'un ensemble de métiers, souvent du CAP au BTS, apprentissage compris.",
        "EREA et LEA : établissements d'enseignement adapté, souvent avec internat, qui accueillent des élèves en grande difficulté scolaire ou sociale ou en situation de handicap ; on y prépare surtout des CAP.",
        'ULIS existe aussi en lycée, dont les ULIS pro en lycée professionnel.'
      ] },
      { t: 'À savoir', l: [
        "Les établissements privés sous contrat suivent les mêmes programmes ; les enseignants y sont payés par l'État.",
        "Le projet d'établissement fixe pour plusieurs années les priorités de l'établissement."
      ] }
    ],
    textes: [['Éduscol, EREA et LEA', 'https://eduscol.education.gouv.fr/5433/les-etablissements-regionaux-d-enseignement-adapte'], ['Onisep, les ULIS au collège et au lycée', 'https://www.onisep.fr/inclusion-et-handicap/les-parcours-de-scolarite/les-dispositifs-d-accompagnement-au-college-et-au-lycee/les-ulis-au-college-lycee-et-lycee-professionnel']],
    liees: ['eleve-allophone', 'classe-heterogene', 'premier-cours']
  },
  {
    id: 'acteurs', titre: 'Les acteurs',
    essentiel: "Autour de l'élève, chaque adulte a un rôle précis. Savoir à qui s'adresser est la moitié de la bonne réponse dans une mise en situation : on ne règle presque jamais un problème seul.",
    visuel: 'acteurs',
    sections: [
      { t: 'Direction', l: [
        "Chef d'établissement (principal en collège, proviseur en lycée) : représente l'État, dirige l'établissement, préside le CA et le conseil de discipline, décide des sanctions.",
        "Adjoint : organisation (emplois du temps, examens) et suivi pédagogique.",
        'Gestionnaire : budget, restauration, agents et matériel.'
      ] },
      { t: 'Pédagogie', l: [
        'Professeurs : enseignent, évaluent, et participent à l\'éducation des élèves.',
        "Professeur principal : coordonne l'équipe de la classe, suit les élèves et prépare l'orientation.",
        "Professeur documentaliste : gère le CDI et forme à la recherche d'information et à l'éducation aux médias.",
        "DDFPT (lycée professionnel ou technologique) : organise les ateliers, la sécurité des plateaux techniques et les relations avec les entreprises."
      ] },
      { t: 'Vie scolaire', l: [
        "CPE : suivi éducatif des élèves, assiduité, climat scolaire, vie lycéenne ou collégienne. C'est souvent le premier relais de l'enseignant.",
        "AED (assistants d'éducation) : surveillance, accueil, accompagnement des élèves.",
        "Délégués de classe : élus par les élèves, ils les représentent, notamment au conseil de classe."
      ] },
      { t: 'Santé et social', l: [
        "Infirmier : soins, écoute, éducation à la santé, mise en œuvre des PAI avec le médecin.",
        'Médecin scolaire : avis médicaux, PAI, PAP ; il intervient souvent sur plusieurs établissements.',
        "Assistant social : aides financières (fonds sociaux), difficultés familiales, protection de l'enfance.",
        "Psychologue de l'Éducation nationale : orientation, difficultés scolaires ou psychologiques."
      ] },
      { t: 'Inclusion', l: [
        "AESH : accompagne un ou plusieurs élèves en situation de handicap pour leur permettre d'accéder aux apprentissages ; l'enseignement reste celui du professeur.",
        "Enseignant référent : suit le projet personnalisé de scolarisation (PPS) et réunit l'équipe de suivi de la scolarisation (ESS).",
        "Coordonnateur ULIS : organise la scolarité des élèves de l'ULIS.",
        "Coordonnateur PIAL ou PAS : organise l'accompagnement des élèves dans un secteur (voir la fiche Santé et inclusion)."
      ] },
      { t: 'Autour', l: [
        'Familles, agents de la collectivité (accueil, entretien, restauration), entreprises et tuteurs, associations, police ou gendarmerie, structures de soins.'
      ] }
    ],
    tableau: {
      titre: "Ce qui change selon l'établissement",
      entetes: ['', 'Collège', 'Lycée général et techno', 'Lycée pro', 'EREA'],
      lignes: [
        ['Chef d\'établissement', 'Principal', 'Proviseur', 'Proviseur', 'Directeur'],
        ['Adjoints', 'Principal adjoint ; directeur adjoint de SEGPA s\'il y a une SEGPA', 'Proviseur adjoint', 'Proviseur adjoint', 'Selon la taille de l\'établissement'],
        ['DDFPT', 'Non', 'Oui, s\'il y a des formations technologiques', 'Oui', 'Selon les formations'],
        ['Élèves élus', 'Délégués de classe ; souvent un CVC', 'Délégués de classe ; CVL', 'Délégués de classe ; CVL', 'Délégués de classe'],
        ['Dispositifs fréquents', 'SEGPA, ULIS, UPE2A', 'ULIS, UPE2A', 'ULIS pro, UPE2A', 'Enseignement adapté, internat'],
        ['Lien avec l\'entreprise', 'Stage d\'observation en 3e', 'Stage de seconde (modalités à vérifier chaque année)', 'PFMP, bureau des entreprises', 'Stages en entreprise'],
        ['Collectivité', 'Département', 'Région', 'Région', 'Région']
      ],
      note: "Partout : professeurs, professeur principal, CPE, AED, infirmier, assistant social, psychologue de l'Éducation nationale, AESH. Médecin scolaire, assistant social et psychologue sont souvent partagés entre plusieurs établissements."
    },
    textes: [['Référentiel des compétences professionnelles (2013)', 'https://www.devenirenseignant.gouv.fr/le-referentiel-de-competences-des-metiers-du-professorat-et-de-l-education-475']],
    liees: ['desaccord-cpe', 'premiere-seance-aesh', 'pleurs-recreation', 'malaise-faim']
  },
  {
    id: 'instances', titre: 'Les instances',
    essentiel: "Les instances sont les réunions où se prennent les décisions. Le conseil d'administration vote ; d'autres conseils préparent, proposent ou décident pour un élève.",
    sections: [
      { t: "Conseil d'administration (CA)", l: [
        "Organe qui décide : budget, règlement intérieur, projet d'établissement, répartition des heures d'enseignement, voyages scolaires.",
        'Un tiers de représentants des personnels, un tiers de parents et d\'élèves, un tiers d\'administration, de collectivités et de personnalités qualifiées.',
        "30 membres en lycée et en collège de plus de 600 élèves (ou avec une SEGPA), 24 en collège de moins de 600 élèves et en EREA.",
        'Les élections ont lieu avant la fin de la septième semaine de l\'année.'
      ] },
      { t: 'Pour la pédagogie', l: [
        "Conseil pédagogique : présidé par le chef d'établissement ; prépare la partie pédagogique du projet d'établissement et favorise la concertation entre professeurs.",
        "Conseil de classe : chaque trimestre ou semestre ; examine le travail et les résultats des élèves et formule des propositions d'orientation.",
        "Équipe éducative : réunie autour d'un élève en difficulté, avec la famille."
      ] },
      { t: 'Pour la discipline', l: [
        "Commission éducative : cherche une réponse éducative pour un élève dont le comportement pose problème, avant ou à la place d'une sanction.",
        "Conseil de discipline : 14 membres (13 sans adjoint), présidé par le chef d'établissement ; seul compétent pour l'exclusion définitive."
      ] },
      { t: 'Pour les élèves et la prévention', l: [
        'CVL (lycée) : conseil des délégués pour la vie lycéenne, 10 lycéens élus pour deux ans ; consulté sur la vie au lycée. Le collège a souvent un CVC.',
        "CESCE : comité d'éducation à la santé, à la citoyenneté et à l'environnement (ancien CESC, élargi en 2022).",
        "Commission d'hygiène et de sécurité : en lycée professionnel et technologique notamment."
      ] }
    ],
    textes: [['IH2EF, le conseil d\'administration', 'https://www.ih2ef.gouv.fr/conseil-dadministration'], ['IH2EF, le conseil de discipline', 'https://www.ih2ef.gouv.fr/conseil-de-discipline'], ['IH2EF, le CESCE', 'https://www.ih2ef.gouv.fr/node/1017'], ['BO du 30 août 2018, instances de la vie lycéenne', 'https://www.education.gouv.fr/bo/18/Hebdo31/MENE1821564C.htm']],
    liees: ['moqueries-conseil-classe', 'parents-refusent-aide', 'desaccord-cpe', 'voyage-impaye']
  },
  {
    id: 'discipline', titre: 'Punitions et sanctions',
    essentiel: "Les punitions répondent aux manquements mineurs et peuvent être données par tout personnel. Les sanctions répondent aux faits graves : seuls le chef d'établissement ou le conseil de discipline les prononcent.",
    visuel: 'sanctions',
    sections: [
      { t: 'Les règles à retenir', l: [
        'La liste des sanctions est fixée par l\'article R511-13 du Code de l\'éducation et elle est limitative : on ne peut pas en inventer.',
        "L'exclusion ponctuelle de cours est une punition exceptionnelle : l'élève est toujours pris en charge (jamais seul dans le couloir), avec un travail, et un rapport écrit va au CPE et au chef d'établissement.",
        'On ne met jamais zéro pour punir un comportement : la note évalue les acquis (circulaire du 27 mai 2014).',
        "La punition ou la sanction doit être proportionnée, individuelle (pas de punition collective) et expliquée à l'élève.",
        "Le chef d'établissement doit engager une procédure disciplinaire en cas de violence verbale envers un personnel, de violence physique ou d'acte grave (article R421-10)."
      ] },
      { t: 'Le rôle de l\'enseignant', l: [
        'Punir quand c\'est nécessaire, en restant dans la liste du règlement intérieur.',
        'Rapporter les faits graves par écrit, de façon factuelle, pour que la direction décide.',
        'Travailler avec le CPE : la réponse éducative compte autant que la punition.'
      ] }
    ],
    nouveau: [
      "L'élève a le droit de se taire pendant la procédure disciplinaire (décision du Conseil constitutionnel du 26 juin 2024).",
      "Depuis 2023, la procédure peut viser un harcèlement commis contre un élève d'un autre établissement.",
      "Mesure de responsabilisation (décret n° 2026-637 du 16 juillet 2026, faits commis depuis la rentrée 2026) : l'accord de l'élève ou de ses représentants légaux n'est demandé que si elle a lieu hors du temps scolaire ; elle peut se faire dans un autre établissement ; quand elle remplace une exclusion temporaire, elle peut se dérouler en partie pendant les cours, après un engagement écrit de l'élève.",
      "Procédure disciplinaire (décret n° 2026-414 du 28 mai 2026, rentrée 2026) : la commission académique d'appel est resserrée, et l'inscription au CNED n'est plus une voie de rescolarisation après une exclusion définitive.",
      "Protection de la communauté éducative (décret n° 2026-687 du 28 juillet 2026) : si le comportement d'un membre de la famille d'un élève fait peser un risque caractérisé sur la sécurité ou la santé d'un personnel, ou trouble gravement le fonctionnement de l'établissement, le chef d'établissement peut saisir le DASEN, qui peut affecter l'élève dans un autre établissement. Pendant la procédure, l'accès de l'élève ou du parent concerné peut être suspendu cinq jours au plus."
    ],
    textes: [['Éduscol, les procédures disciplinaires', 'https://eduscol.education.gouv.fr/5043/les-procedures-disciplinaires'], ['BO du 29 mai 2014, punitions et sanctions', 'https://www.education.gouv.fr/bo/14/Hebdo22/MENE1406107C.htm'], ['IH2EF, procédures disciplinaires', 'https://www.ih2ef.gouv.fr/node/6762']],
    cats: ['gestion']
  },
  {
    id: 'laicite', titre: 'La laïcité',
    essentiel: "L'école publique garantit la liberté de conscience de chacun. Les personnels sont neutres ; les élèves ne portent pas de signes religieux ostensibles ; aucun enseignement ne peut être refusé pour des raisons religieuses.",
    sections: [
      { t: 'Ce qui est confirmé', l: [
        'Loi du 15 mars 2004 : interdiction pour les élèves des signes et tenues manifestant ostensiblement une appartenance religieuse, dans les écoles, collèges et lycées publics.',
        "Abaya et qamis : interdits depuis la note de service du 31 août 2023, ce que le Conseil d'État a jugé conforme à la loi le 27 septembre 2024.",
        'Les personnels sont soumis à une stricte neutralité, dans leur tenue comme dans leurs propos.',
        "Les contenus d'enseignement ne se négocient pas : un élève ne peut pas refuser un cours ou une activité au nom de ses convictions.",
        "Parents accompagnateurs de sortie : ils ne sont pas soumis par principe à la neutralité religieuse (Conseil d'État, 2013), mais des restrictions sont possibles en cas de prosélytisme ou de trouble au fonctionnement du service, et une exigence de neutralité peut s'appliquer quand un parent participe directement à une activité d'enseignement en classe."
      ] },
      { t: 'Que faire face à une atteinte', l: [
        'Rappeler le cadre calmement, sans humilier, en expliquant le sens de la règle.',
        "Informer la direction, qui peut s'appuyer sur l'équipe académique « valeurs de la République ».",
        "Les personnels disposent d'un formulaire en ligne pour signaler une atteinte à la laïcité.",
        "S'appuyer sur la Charte de la laïcité à l'école et le vademecum « La laïcité à l'école »."
      ] }
    ],
    enCours: [
      "Des propositions de loi veulent étendre la neutralité aux parents accompagnateurs ou l'interdiction des signes religieux à toutes les activités scolaires, même hors de l'établissement. Rien n'est adopté définitivement à ce jour."
    ],
    textes: [['Éduscol, la laïcité à l\'école', 'https://eduscol.education.gouv.fr/1618/la-laicite-l-ecole'], ['education.gouv.fr, la laïcité à l\'école', 'https://www.education.gouv.fr/la-laicite-l-ecole-12482'], ["Conseil d'État, abaya (2024)", 'https://conseil-etat.fr/site/actualites/laicite-l-interdiction-du-port-de-tenues-de-type-abaya-a-l-ecole-est-conforme-a-la-loi']],
    cats: ['valeurs']
  },
  {
    id: 'harcelement', titre: 'Harcèlement et discriminations',
    essentiel: "Le harcèlement scolaire est un délit. Tout adulte qui le repère doit agir et en parler à l'équipe. Les propos racistes, sexistes, homophobes ou liés au handicap appellent toujours une réponse.",
    sections: [
      { t: 'Le cadre', l: [
        'Délit de harcèlement scolaire depuis la loi du 2 mars 2022.',
        "Programme pHARe obligatoire de l'école au lycée : une équipe ressource formée dans chaque établissement et des élèves ambassadeurs.",
        "Le 3018 est le numéro national unique contre le harcèlement et le cyberharcèlement (gratuit, 7 jours sur 7, de 9 h à 23 h).",
        "Les discriminations (origine, sexe, orientation sexuelle, handicap, religion...) sont interdites ; l'école a pour mission de les combattre."
      ] },
      { t: 'Les bons réflexes', l: [
        "Faire cesser immédiatement les propos ou les gestes, sans minimiser (« ce n'est qu'une blague »).",
        "Protéger la victime et l'écouter à part, sans la confronter à ses harceleurs.",
        "Informer le CPE et l'équipe ressource pHARe, qui organisent la suite.",
        "Ne pas oublier les témoins : la classe doit comprendre que ce n'est pas acceptable.",
        "En cas d'images ou de publications en ligne : ne pas les diffuser, les signaler, alerter la direction."
      ] }
    ],
    nouveau: ['Les anciens supports qui citent le 3020 sont dépassés : le numéro est désormais le 3018.'],
    textes: [['education.gouv.fr, lutte contre le harcèlement', 'https://www.education.gouv.fr/non-au-harcelement/politique-de-lutte-contre-le-harcelement-l-ecole-289530'], ['Service-public.fr, harcèlement scolaire', 'https://www.service-public.gouv.fr/particuliers/actualites/A14657']],
    cats: ['discriminations']
  },
  {
    id: 'protection', titre: "Protection de l'enfance",
    essentiel: "Si un élève est en danger ou risque de l'être, l'enseignant ne garde pas l'information pour lui et n'enquête pas : il écoute, note et transmet sans attendre, avec la direction et les personnels sociaux et de santé.",
    sections: [
      { t: 'Deux circuits', l: [
        "Danger ou risque de danger : information préoccupante transmise à la CRIP du département (cellule de recueil des informations préoccupantes), en lien avec le chef d'établissement, l'assistant social ou l'infirmier.",
        'Danger grave et immédiat : signalement au procureur de la République (article 40 du Code de procédure pénale pour les fonctionnaires).',
        'Le 119 (Allô enfance en danger) répond 24 heures sur 24.'
      ] },
      { t: 'Face à une confidence', l: [
        "Écouter sans poser de questions qui orientent la réponse, et sans enquêter.",
        "Noter les propos exacts de l'élève, avec la date.",
        'Ne jamais promettre le secret : expliquer qu\'on va devoir en parler pour le protéger.',
        "Ne pas rester seul : prévenir le jour même la direction, l'assistant social ou l'infirmier.",
        "Ne pas contacter soi-même la famille si elle est peut-être en cause."
      ] }
    ],
    textes: [['Éduscol, enfants en danger', 'https://eduscol.education.gouv.fr/4974/enfants-en-danger-comment-les-reperer-et-que-faire'], ['Service-public.fr, enfant en danger', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F781']],
    cats: ['protection']
  },
  {
    id: 'securite', titre: 'La sécurité',
    essentiel: "L'enseignant est responsable de la sécurité des élèves qui lui sont confiés : en classe, en atelier, en sortie et pendant une alerte. Il connaît les consignes avant d'en avoir besoin.",
    sections: [
      { t: 'Les alertes', l: [
        "Incendie : évacuer tout de suite, sans affaires, porte fermée sans être verrouillée, liste d'élèves en main, appel au point de rassemblement.",
        "PPMS unifié depuis la circulaire du 8 juin 2023 : un seul plan pour les risques majeurs et l'intrusion. Postures : évacuation, mise à l'abri, s'échapper ou se cacher.",
        'Deux exercices PPMS par an (l\'un en début d\'année, l\'autre plus tard dans l\'année), distincts des exercices incendie.',
        'Intrusion : verrouiller, éteindre, s\'éloigner des portes et fenêtres, silence, téléphones en silencieux, attendre les consignes.'
      ] },
      { t: 'Au quotidien', l: [
        "Obligation de surveillance : un élève ne quitte jamais la classe seul s'il est malade ou blessé, et un élève qui sort sans autorisation est signalé tout de suite à la vie scolaire.",
        "En atelier ou en laboratoire : équipements de protection obligatoires, consignes rappelées, fiches de données de sécurité des produits.",
        'Sorties scolaires : autorisation du chef d\'établissement, taux d\'encadrement, comptages réguliers, numéros utiles.',
        "Tout accident d'élève, même léger, fait l'objet d'une déclaration auprès de la direction."
      ] },
      { t: 'Numéros d\'urgence', l: ['15 SAMU · 18 pompiers · 17 police · 112 numéro européen · 114 par SMS pour les personnes sourdes ou malentendantes.'] }
    ],
    textes: [['BO du 29 juin 2023, PPMS', 'https://www.education.gouv.fr/bo/2023/Hebdo26/MENE2307453C'], ['Éduscol, sécurité des établissements', 'https://eduscol.education.gouv.fr/4782/assurer-la-securite-des-ecoles-et-des-etablissements']],
    cats: ['securite']
  },
  {
    id: 'sante-inclusion', titre: 'Santé et inclusion',
    essentiel: "L'école accueille tous les élèves. Selon le besoin, un plan écrit organise les adaptations : PAI pour la santé, PAP pour les troubles des apprentissages, PPS pour le handicap, PPRE pour les difficultés scolaires.",
    sections: [
      { t: 'Les quatre plans', l: [
        "PAI (projet d'accueil individualisé) : maladie chronique, allergie, traitement ; il dit quoi faire en cas d'urgence. Demandé par la famille, rédigé avec le médecin.",
        "PAP (plan d'accompagnement personnalisé) : troubles des apprentissages (dys, TDAH...) ; adaptations pédagogiques, après avis du médecin scolaire et avec l'accord de la famille.",
        "PPS (projet personnalisé de scolarisation) : handicap reconnu par la MDPH ; peut prévoir une AESH, du matériel, une ULIS.",
        "PPRE (programme personnalisé de réussite éducative) : difficultés scolaires, mis en place par l'équipe pédagogique."
      ] },
      { t: 'En classe', l: [
        'Lire les plans de ses élèves en début d\'année et les appliquer dans sa matière.',
        'Adapter la forme (consignes, supports, temps) sans changer les compétences évaluées.',
        'Rester discret : une adaptation ne se présente pas comme un avantage devant la classe.',
        "Travailler avec l'AESH : préparer avec elle la séance et clarifier les rôles."
      ] },
      { t: 'Les premiers gestes', l: [
        "Personne inconsciente qui respire : position latérale de sécurité, appel au 15, rien à boire ni à avaler.",
        "Élève qui a un PAI : appliquer le protocole d'urgence prévu, sans attendre.",
        'Saignement de nez : assis, tête penchée en avant, compression.',
        'Se former aux gestes de premiers secours (PSC1) est fortement conseillé.'
      ] }
    ],
    enCours: [
      "Les pôles d'appui à la scolarité (PAS) remplacent peu à peu les PIAL depuis la circulaire du 1er septembre 2025 : près de 500 à la rentrée 2025, dans 81 départements, et environ 1 000 de plus annoncés pour la rentrée 2026. Le Parlement a pourtant refusé, en juillet 2025 puis en mai 2026, d'inscrire leur généralisation dans la loi. Selon les territoires, on trouve donc des PIAL ou des PAS."
    ],
    textes: [['BO du 4 septembre 2025, pôles d\'appui à la scolarité', 'https://www.education.gouv.fr/bo/2025/Hebdo33/MENE2520651C']],
    cats: ['inclusion', 'sante']
  },
  {
    id: 'familles', titre: 'Familles, stages et partenaires',
    essentiel: "Les parents sont membres de la communauté éducative : ils ont droit à l'information et au dialogue. Les stages et périodes en entreprise, du collège au lycée professionnel, se font dans un cadre précis, avec une convention.",
    sections: [
      { t: 'Avec les familles', l: [
        "Les deux parents ont les mêmes droits d'information sur la scolarité, sauf décision de justice contraire. L'école reste neutre dans les conflits familiaux.",
        "Rencontres sur rendez-vous, dans l'établissement ; pas d'échange sur un élève devant d'autres personnes.",
        "Les parents élisent des représentants au conseil d'administration et assistent au conseil de classe par leurs délégués.",
        "Un message agressif ne se traite pas à chaud : informer la direction et proposer un rendez-vous cadré.",
        "Menaces ou violences envers un personnel : signalement à la direction ; depuis décembre 2024, l'administration peut accorder la protection fonctionnelle sans attendre une demande quand les faits sont établis, avec un accompagnement pour porter plainte."
      ] },
      { t: 'Stages et entreprise', l: [
        "Collège : stage d'observation en 3e, avec une convention.",
        'Lycée professionnel : PFMP prévues par le diplôme, avec une convention et une annexe pédagogique qui fixe les activités ; elles sont gratifiées par l\'État : 50 euros par semaine en seconde pro et en 1re année de CAP, 75 euros en première pro et en 2e année de CAP, 100 euros en terminale pro.',
        "Chaque lycée professionnel a un bureau des entreprises qui aide à trouver des stages ; la recherche ne repose pas sur le seul élève.",
        "Le professeur suit l'élève et visite l'entreprise ; si les activités ne respectent pas la convention, l'établissement intervient."
      ] },
      { t: 'Aides aux familles', l: [
        'Bourses, fonds sociaux (cantine, voyages, matériel) : orienter discrètement vers l\'assistant social ou le gestionnaire.',
        "Aucun élève ne doit être écarté d'un voyage ou d'une sortie pour une raison financière."
      ] }
    ],
    nouveau: [
      'Bac professionnel : à partir de la session 2027, les épreuves écrites reviennent à la mi-juin.'
    ],
    enCours: [
      "Terminale bac pro, rentrée 2026 : un parcours personnalisé avec du soutien tout au long de l'année et deux semaines au choix, préparation à l'insertion professionnelle ou à la poursuite d'études, organisées par chaque établissement. Détails à confirmer sur Éduscol.",
      "Le stage de seconde générale et technologique (deux semaines en juin, mis en place en 2024) : vérifier ses modalités pour l'année en cours.",
      "La proposition de loi « protéger l'école » prévoit d'inscrire dans la loi l'automaticité de la protection fonctionnelle. Adoption définitive non confirmée."
    ],
    textes: [['BO du 5 décembre 2024, plan pour la tranquillité scolaire', 'https://www.education.gouv.fr/bo/2024/Hebdo46/MENG2433149N'], ['Onisep, le lycée professionnel', 'https://www.onisep.fr/orientation/le-lycee/le-lycee-professionnel-quels-changements-pour-les-eleves'], ['CIDJ, bac pro à la rentrée 2026', 'https://www.cidj.com/s-orienter/apres-la-3eme/bac-pro-ce-qui-change-a-partir-de-la-rentree-2026']],
    cats: ['parents']
  }
];

// Textes officiels de référence, affichés dans l'onglet Sources.
const TEXTES_OFFICIELS = [
  ['Éduscol, les procédures disciplinaires', 'https://eduscol.education.gouv.fr/5043/les-procedures-disciplinaires'],
  ['Circulaire du 27 mai 2014, punitions et sanctions', 'https://www.education.gouv.fr/bo/14/Hebdo22/MENE1406107C.htm'],
  ['Note de service du 4 décembre 2024, tranquillité scolaire', 'https://www.education.gouv.fr/bo/2024/Hebdo46/MENG2433149N'],
  ['Circulaire du 8 juin 2023, PPMS unifié', 'https://www.education.gouv.fr/bo/2023/Hebdo26/MENE2307453C'],
  ['Circulaire du 2 juillet 2026, téléphone portable au lycée', 'https://www.education.gouv.fr/bo/2026/Hebdo27/MENE2617958C'],
  ['Circulaire du 1er septembre 2025, pôles d\'appui à la scolarité', 'https://www.education.gouv.fr/bo/2025/Hebdo33/MENE2520651C'],
  ['Programme EVARS (BO du 6 février 2025)', 'https://eduscol.education.gouv.fr/5916/mettre-en-oeuvre-le-programme-evarevars'],
  ['Éduscol, la laïcité à l\'école', 'https://eduscol.education.gouv.fr/1618/la-laicite-l-ecole'],
  ['Éduscol, enfants en danger', 'https://eduscol.education.gouv.fr/4974/enfants-en-danger-comment-les-reperer-et-que-faire'],
  ['Référentiel des compétences professionnelles (2013)', 'https://www.devenirenseignant.gouv.fr/le-referentiel-de-competences-des-metiers-du-professorat-et-de-l-education-475']
];
