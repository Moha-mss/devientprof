// Lot 7 : situations de vie scolaire tirées du rapport du jury du CAPES externe SVT, session 2025
// (annexe : sujets proposés lors de l'épreuve d'entretien, pages 229 à 232). Situations reformulées.
// Cadre juridique vérifié en décembre 2026 (voir docs/veille-reglementaire.md).

(() => {
  const SVT = "Rapport du jury CAPES externe SVT 2025, annexe des sujets de l'épreuve d'entretien (situation de vie scolaire, reformulée)";
  const V = { p: 'pertinent', a: 'acceptable', e: 'eviter' };
  const C = l => l.map((c, i) => ({ k: 'ABCD'[i], v: V[c[0]], t: c[1], fb: c[2] }));
  const REP = o => { const r = {}; Object.keys(o).forEach(k => { r[k] = { p: o[k][0], r: o[k][1] }; if (o[k][2] !== undefined) r[k].qui = o[k][2]; }); return r; };

  const lot = [
    {
      id: 'main-dans-la-main', cat: 'discriminations', titre: 'On te demande de séparer deux garçons qui se tiennent la main',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Deux élèves de ta classe viennent te voir : « Monsieur, dans la cour, il y a deux garçons qui se tiennent la main. Vous devriez les séparer, c'est pas normal. »",
      choix: C([
        ['e', "Tu vas voir les deux garçons pour leur demander d'être plus discrets dans la cour.", "Tu donnes raison à la demande : c'est traiter différemment des élèves en raison de leur orientation supposée."],
        ['p', "Tu refuses : ils ne font rien d'interdit. Tu expliques pourquoi et tu restes attentif à d'éventuelles moqueries, avec le CPE.", "Pas de traitement différent, une réponse éducative aux élèves qui demandent, et de la vigilance sur un risque de harcèlement."],
        ['a', "Tu réponds que ça ne te regarde pas et que ce n'est pas ton rôle de surveiller la cour.", "Tu ne sépares personne, mais tu laisses passer un préjugé sans réponse éducative."],
        ['e', "Tu signales les deux garçons au CPE pour qu'il en parle à leurs familles.", "Informer les familles de l'orientation supposée d'un élève peut le mettre en danger : ce n'est pas un fait à signaler."]
      ]),
      grille: {
        valeurs: "Égalité, non-discrimination, respect de la vie privée.",
        cadre: "Lutte contre les discriminations et les LGBTphobies à l'école (Code de l'éducation, article L111-1 : l'école veille à l'inclusion de tous) ; programme pHARe contre le harcèlement.",
        immediat: "Refus expliqué aux élèves qui demandent.", moyen: "Vigilance sur les moqueries, travail en heure de vie de classe.",
        acteurs: "CPE, professeur principal.", prevention: "Éducation au respect des différences, référents égalité de l'établissement."
      },
      scene: { decor: 'salle_classe', type: 'interpellation', cible: 2, groupe: [3], ambiance: 'calme', travail: false,
        intro: [{ qui: 'cible', txt: "Il faut les séparer, c'est pas normal !", t: 800 }],
        repliques: REP({ A: ["Je vais leur demander d'être discrets.", 'Merci !'], B: ["Ils ne font rien d'interdit. Chacun a le droit d'être comme il est.", 'Ah... OK.'], C: ['Ça ne me regarde pas.', 'Bon...'], D: ['Je préviens le CPE et les familles.', 'Bien fait !'] }) }
    },
    {
      id: 'ecchymoses-bras', cat: 'protection', titre: 'Tu remarques des ecchymoses sur les bras d\'une élève',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Pendant l'heure de vie de classe, une élève relève ses manches : tu remarques plusieurs ecchymoses sur ses avant-bras. Elle les recouvre vite en voyant ton regard.",
      choix: C([
        ['a', "Tu la prends à part en fin d'heure pour lui demander, sans insister, si tout va bien, puis tu en parles à l'infirmière.", "L'écoute est bienveillante et l'infirmière est un bon relais, mais ce que tu as vu doit aussi être transmis par écrit à la direction."],
        ['e', "Tu lui demandes de te montrer ses bras et de t'expliquer d'où viennent ces marques.", "Ce n'est pas à toi d'examiner ni d'enquêter : tu risques d'abîmer sa parole et de la mettre en difficulté."],
        ['e', "Tu attends de revoir d'autres marques avant de faire quoi que ce soit, pour ne pas accuser sa famille à tort.", "Tu n'as pas à avoir de certitude : un doute suffit pour transmettre une information préoccupante."],
        ['p', "Tu restes discret devant la classe, tu informes le jour même la direction et l'infirmière par écrit, avec des faits précis.", "Tu observes, tu transmets sans enquêter : le chef d'établissement décide d'une information préoccupante à la CRIP."]
      ]),
      grille: {
        valeurs: "Protection de l'enfance, intérêt de l'élève.",
        cadre: "Information préoccupante transmise à la cellule départementale (CRIP), article L226-2-1 du Code de l'action sociale et des familles ; signalement au procureur en cas de danger grave ; numéro 119.",
        immediat: "Discrétion devant la classe, écrit factuel le jour même.", moyen: "Suivi par l'infirmière, l'assistante sociale et la direction.",
        acteurs: "Chef d'établissement, infirmière, assistante sociale, CPE.", prevention: "Connaître le protocole de protection de l'enfance de l'établissement."
      },
      scene: { decor: 'salle_classe', type: 'interpellation', cible: 7, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: '...', t: 900 }],
        repliques: REP({ A: ['Tout va bien ? Je suis là si besoin.', 'Oui, oui...'], B: ['Montre-moi tes bras.', "Non ! C'est rien..."], C: ["J'attends de voir.", '...'], D: ['(Tu notes ce que tu as vu pour la direction.)', '...'] }) }
    },
    {
      id: 'claque-fesses-couloir', cat: 'discriminations', titre: 'Un garçon claque les fesses d\'une fille dans le couloir',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Dans le couloir, tu vois un garçon donner une claque sur les fesses d'une élève. Le groupe autour éclate de rire. L'élève baisse les yeux et s'éloigne.",
      choix: C([
        ['e', "Tu fais un rappel général au groupe sur le respect, sans nommer personne pour ne pas humilier l'élève.", "Le geste est grave : il appelle une réponse individuelle, et la victime a besoin qu'on s'occupe d'elle."],
        ['p', "Tu arrêtes la scène, tu dis clairement que ce geste est interdit, tu prends le nom de l'élève, tu vas voir la victime et tu fais un rapport à la direction.", "Réaction immédiate, protection de la victime et transmission : ce geste peut relever d'une agression sexuelle."],
        ['e', "Tu demandes à l'élève si elle veut porter plainte, et sinon tu laisses passer.", "Ce n'est pas à elle de décider s'il y a une suite : l'établissement doit réagir."],
        ['a', "Tu reprends vertement le garçon devant tout le groupe et tu lui donnes une punition.", "Tu réagis, mais la victime est oubliée et les faits doivent remonter à la direction."]
      ]),
      grille: {
        valeurs: "Respect, égalité filles-garçons, intégrité de la personne.",
        cadre: "Un contact imposé sur les fesses peut constituer une agression sexuelle (article 222-22 du Code pénal) ; le chef d'établissement engage une procédure disciplinaire en cas de violence physique (article R421-10 du Code de l'éducation).",
        immediat: "Arrêter, nommer l'interdit, s'occuper de la victime.", moyen: "Rapport écrit, suite décidée par la direction, information des familles.",
        acteurs: "CPE, chef d'établissement, infirmière.", prevention: "Éducation au consentement (programme d'éducation à la vie affective, relationnelle et sexuelle)."
      },
      scene: { decor: 'couloir', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: 'Hahaha !', t: 700 }],
        repliques: REP({ A: ['Respectez-vous les uns les autres.', 'Hahaha...'], B: ["Ce geste est interdit. Ton nom ? Toi, viens avec moi.", '...'], C: ['Tu veux porter plainte ?', 'Non...', 'cible2'], D: ['Puni, devant tout le monde !', "C'était pour rire !"] }) }
    },
    {
      id: 'malades-voyage', cat: 'sante', titre: 'Pendant un voyage, une dizaine d\'élèves vomissent',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Tu es responsable d'un voyage scolaire en Italie. Pendant la visite d'un musée, une dizaine d'élèves se mettent à vomir les uns après les autres.",
      choix: C([
        ['p', "Tu sors les malades avec un collègue, le reste du groupe reste encadré, tu appelles le 112 pour un avis médical et tu préviens le chef d'établissement.", "Les élèves sont pris en charge, le groupe reste surveillé, un avis médical est demandé et l'établissement est informé."],
        ['e', "Tu continues la visite avec le groupe et tu laisses les élèves malades se reposer seuls dans le hall du musée.", "Des élèves malades ne restent jamais sans adulte."],
        ['a', "Tu ramènes tout le groupe à l'hôtel et tu appelles les familles une par une pour les prévenir.", "Tu mets le groupe à l'abri, mais il faut un avis médical, et c'est l'établissement qui coordonne l'information des familles."],
        ['e', "Tu donnes aux élèves malades des médicaments contre les nausées achetés à la pharmacie voisine.", "Tu ne donnes pas de médicament sans avis médical, sauf protocole prévu (PAI)."]
      ]),
      grille: {
        valeurs: "Sécurité et santé des élèves, responsabilité de l'encadrement.",
        cadre: "Sorties et voyages scolaires : encadrement sous l'autorité du chef d'établissement ; 112, numéro d'urgence européen ; pas de médicament sans prescription ni protocole.",
        immediat: "Isoler et accompagner les malades, avis médical, informer.", moyen: "Recenser les cas (intoxication alimentaire possible), suivre avec la direction.",
        acteurs: "Collègues accompagnateurs, chef d'établissement, secours.", prevention: "Fiches sanitaires, PAI et numéros d'urgence emportés en voyage."
      },
      scene: { decor: 'musee', type: 'malaise', cible: 2, groupe: [3, 6, 7], ambiance: 'agitation',
        intro: [{ qui: 'cible', txt: 'Monsieur, je me sens pas bien...', t: 800 }],
        repliques: REP({ A: ['Avec ma collègue, dehors. Le groupe reste là. J\'appelle le 112.', "D'accord..."], B: ['Reposez-vous dans le hall.', 'Seuls ?'], C: ["Tout le monde à l'hôtel !", 'On rentre ?'], D: ['Prenez ça.', "C'est quoi ?"] }) }
    },
    {
      id: 'photo-vestiaire', cat: 'protection', titre: 'Une élève a été photographiée dans les vestiaires',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Dans la cour, une élève en pleurs t'explique que des camarades l'ont photographiée dans les vestiaires d'EPS et que la photo circule sur les réseaux.",
      choix: C([
        ['e', "Tu lui demandes de te montrer la photo pour savoir de quoi il s'agit exactement.", "Tu n'as pas à regarder ni à faire circuler l'image : c'est une nouvelle atteinte à son intimité."],
        ['a', "Tu la rassures et tu lui donnes le numéro 3018 pour faire retirer la photo.", "Le 3018 est utile, mais tu dois aussi l'accompagner et prévenir la direction tout de suite."],
        ['p', "Tu la rassures, tu l'accompagnes au CPE et tu préviens tout de suite la direction, sans regarder ni partager la photo.", "Prise en charge immédiate et transmission : la direction peut saisir le procureur et faire retirer l'image."],
        ['e', "Tu attends le prochain cours d'EPS pour parler à toute la classe du respect dans les vestiaires.", "L'urgence, c'est la victime et l'image qui circule : un rappel général plus tard ne suffit pas."]
      ]),
      grille: {
        valeurs: "Respect de la vie privée et de l'intimité, protection des élèves.",
        cadre: "Captation et diffusion de l'image d'une personne dans un lieu privé sans son accord (article 226-1 du Code pénal), cyberharcèlement ; signalement au procureur (article 40 du Code de procédure pénale) ; 3018, numéro national contre le cyberharcèlement.",
        immediat: "Écouter, rassurer, ne pas regarder l'image, prévenir.", moyen: "Retrait de l'image, procédure disciplinaire, suivi de la victime.",
        acteurs: "CPE, chef d'établissement, infirmière, 3018.", prevention: "Programme pHARe, éducation aux médias et au numérique."
      },
      scene: { decor: 'cour', type: 'interpellation', cible: 4, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Ils ont pris une photo de moi... ça circule partout...', t: 800 }],
        repliques: REP({ A: ['Montre-moi la photo.', 'Non...'], B: ["Appelle le 3018, ils la feront retirer.", "D'accord..."], C: ["Tu as bien fait de me le dire. On va voir le CPE ensemble.", 'Merci...'], D: ["On en parlera en EPS.", '...'] }) }
    },
    {
      id: 'bombes-peinture', cat: 'securite', titre: 'Deux inconnus sortent des toilettes avec des bombes de peinture',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Dans un couloir, deux élèves que tu ne connais pas sortent des toilettes avec des bombes de peinture à la main. En te voyant, ils s'enfuient en courant.",
      choix: C([
        ['e', "Tu cours après eux dans les escaliers pour les rattraper avant qu'ils quittent le bâtiment.", "Poursuivre des élèves en courant expose tout le monde à un accident : ce n'est pas la bonne réaction."],
        ['e', "Tu repeins toi-même par-dessus les tags pour éviter que d'autres élèves les voient.", "Tu effaces les traces dont la direction a besoin pour décider d'une suite."],
        ['p', "Tu notes leur description et l'heure, tu regardes les toilettes sans rien toucher et tu préviens tout de suite la vie scolaire.", "Tu donnes les éléments utiles pour retrouver les élèves, sans te mettre en danger ni effacer les traces."],
        ['a', "Tu préviens la vie scolaire à la fin de ton cours, pour ne pas laisser ta classe.", "Prévenir est juste, mais plus tôt la vie scolaire sait, plus elle a de chances de les retrouver : un message rapide suffit."]
      ]),
      grille: {
        valeurs: "Respect des biens communs, sécurité.",
        cadre: "Dégradation de bien public ; procédure disciplinaire décidée par le chef d'établissement, qui peut porter plainte.",
        immediat: "Observer, ne pas poursuivre, prévenir.", moyen: "Identification par la vie scolaire, réparation possible (mesure de responsabilisation).",
        acteurs: "Vie scolaire, CPE, chef d'établissement, agents.", prevention: "Surveillance des espaces sensibles, travail avec le CVC ou le CVL sur les lieux communs."
      },
      scene: { decor: 'couloir', type: 'interpellation', cible: 3, groupe: [4], ambiance: 'calme', travail: false,
        intro: [{ qui: 'cible', txt: 'Vite, on se tire !', t: 600 }],
        repliques: REP({ A: ['Arrêtez-vous !', 'Cours !'], B: ['(Tu prends un pinceau.)', '...'], C: ["(Tu notes : deux élèves, 10 h 12, sweat rouge.)", '...'], D: ['Je préviendrai après le cours.', '...'] }) }
    },
    {
      id: 'cannabis-voyage', cat: 'securite', titre: 'Des élèves fument du cannabis pendant un voyage',
      tags: ['lycée'], source: SVT,
      texte: "Premier soir d'un voyage scolaire de trois jours. En passant dans le couloir de l'hôtel, tu surprends trois élèves en train de fumer du cannabis dans leur chambre.",
      choix: C([
        ['a', "Tu confisques le produit et tu leur annonces que leurs parents viendront les chercher demain matin.", "Confisquer est juste, mais le retour anticipé se décide avec le chef d'établissement et les familles."],
        ['p', "Tu confisques le produit, tu vérifies leur état, tu les gardes sous surveillance et tu appelles tout de suite le chef d'établissement.", "Sécurité d'abord, puis le chef d'établissement, qui décide des suites et prévient les familles."],
        ['e', "Tu jettes le produit et tu n'en parles à personne pour ne pas gâcher le voyage.", "Tu caches des faits graves dont l'établissement et les familles doivent être informés."],
        ['e', "Tu appelles la police italienne pour qu'elle intervienne à l'hôtel.", "La priorité est la sécurité des élèves et l'information du chef d'établissement, qui décide des suites."]
      ]),
      grille: {
        valeurs: "Protection de la santé, responsabilité de l'encadrement.",
        cadre: "Usage de stupéfiants interdit ; voyage sous l'autorité du chef d'établissement, qui décide des suites (procédure disciplinaire, retour anticipé avec les familles).",
        immediat: "Confisquer, vérifier l'état des élèves, surveiller, informer.", moyen: "Suites décidées par la direction, accompagnement par l'infirmière.",
        acteurs: "Chef d'établissement, collègues accompagnateurs, familles, infirmière.", prevention: "Règles du voyage signées par élèves et familles avant le départ."
      },
      scene: { decor: 'salle_classe3', type: 'telephone', cible: 3, cible2: 4, groupe: [5], ambiance: 'chuchotement', travail: false,
        intro: [{ qui: 'cible', txt: 'Chut, y a quelqu\'un !', t: 800 }],
        repliques: REP({ A: ['Vos parents viennent vous chercher demain.', 'Quoi ?!'], B: ["Donnez-moi ça. Ça va ? J'appelle la proviseure.", 'Pardon...'], C: ["Je jette ça et on n'en parle plus.", 'Merci !'], D: ["J'appelle la police.", 'Non !'] }) }
    },
    {
      id: 'voyage-fils-pas-fille', cat: 'valeurs', titre: 'Une mère autorise son fils à partir en voyage, mais pas sa fille',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "À la réunion d'information sur le voyage scolaire, une mère te dit qu'elle inscrit son fils, mais que sa fille, dans ta classe, ne partira pas : « Pour une fille, ce n'est pas pareil. »",
      choix: C([
        ['e', "Tu lui dis que c'est discriminatoire et que sa fille partira, que cela lui plaise ou non.", "Le voyage est facultatif : la famille décide. L'affrontement ferme le dialogue."],
        ['a', "Tu prends acte de sa décision sans discuter, puisque le voyage est facultatif.", "Tu respectes le cadre, mais tu peux chercher à comprendre ses craintes et la rassurer."],
        ['e', "Tu demandes à l'élève de convaincre elle-même sa mère.", "Tu mets l'élève en porte-à-faux avec sa famille."],
        ['p', "Tu cherches à comprendre ses craintes et tu présentes l'encadrement (chambres, adultes). Tu lui proposes d'en reparler avec le CPE.", "Dialogue et réponses concrètes, dans le respect de la décision finale de la famille."]
      ]),
      grille: {
        valeurs: "Égalité filles-garçons, coéducation avec les familles.",
        cadre: "Sorties et voyages facultatifs soumis à l'accord des responsables légaux ; mission de l'école de favoriser l'égalité entre filles et garçons (article L121-1 du Code de l'éducation).",
        immediat: "Écouter et rassurer sans affrontement.", moyen: "Rencontre avec le CPE, présentation détaillée de l'organisation.",
        acteurs: "CPE, professeur principal, organisateurs du voyage.", prevention: "Informer tôt les familles sur l'encadrement et l'hébergement."
      },
      scene: { decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: "Mon fils part. Ma fille, non : pour une fille, ce n'est pas pareil.", t: 700 }],
        repliques: REP({ A: ["C'est discriminatoire, elle partira.", "Certainement pas !", 'visiteur'], B: ["D'accord, c'est votre choix.", 'Merci.', 'visiteur'], C: ["Elle n'a qu'à vous convaincre.", 'Pardon ?', 'visiteur'], D: ["Qu'est-ce qui vous inquiète ? Les filles ont leurs chambres, avec des adultes.", 'Ah... je ne savais pas.', 'visiteur'] }) }
    },
    {
      id: 'affiche-antivaccin', cat: 'deontologie', titre: 'Un collègue veut que tu relaies une conférence contre la vaccination',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "En salle des professeurs, une affiche annonce une conférence contre la vaccination. Un collègue y a ajouté un mot : « Merci de transmettre l'information à vos élèves. »",
      choix: C([
        ['e', "Tu transmets l'information à tes élèves en précisant que chacun se fera son avis.", "Tu relaies auprès des élèves une position contraire aux connaissances scientifiques : ce n'est pas neutre."],
        ['p', "Tu ne relaies pas l'affiche, tu en parles avec ton collègue et tu informes la direction si la demande continue.", "Tu ne diffuses pas aux élèves un contenu sans base scientifique, et tu passes par le dialogue puis la direction."],
        ['a', "Tu ne transmets rien aux élèves et tu n'en parles à personne.", "Tu ne relaies pas, ce qui est l'essentiel, mais d'autres collègues pourraient le faire."],
        ['e', "Tu arraches l'affiche et tu laisses un mot critiquant ton collègue.", "Tu réponds par un conflit public au lieu de passer par le dialogue et la direction."]
      ]),
      grille: {
        valeurs: "Neutralité, rigueur scientifique, exigences du service public.",
        cadre: "Obligation de neutralité des agents publics ; enseignement conforme aux programmes et à l'état des connaissances scientifiques ; communication aux élèves sous l'autorité du chef d'établissement.",
        immediat: "Ne pas relayer, dialoguer avec le collègue.", moyen: "Informer la direction si besoin.",
        acteurs: "Collègue, chef d'établissement.", prevention: "Éducation à l'esprit critique et à la santé, appuyée sur les connaissances scientifiques."
      },
      scene: { decor: 'salle_profs', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Tu pourras en parler à tes élèves ?', t: 700 }],
        repliques: REP({ A: ["Oui, ils se feront leur avis.", 'Merci !', 'visiteur'], B: ["Non, je ne relaie pas ça aux élèves. On peut en parler ?", 'Euh... si tu veux.', 'visiteur'], C: ['...', 'Alors ?', 'visiteur'], D: ['(Tu arraches l\'affiche.)', "Hé !", 'visiteur'] }) }
    },
    {
      id: 'interroge-que-garcons', cat: 'discriminations', titre: 'Des élèves disent qu\'un collègue n\'interroge que les garçons',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Tu es professeur principal. Plusieurs élèves filles viennent te dire que le professeur de mathématiques n'interroge que les garçons et les met à l'écart.",
      choix: C([
        ['e', "Tu leur réponds que leur professeur a sûrement ses raisons et qu'elles doivent lever la main plus souvent.", "Tu écartes leur parole sans rien vérifier."],
        ['e', "Tu vas tout de suite voir la direction pour signaler ton collègue pour discrimination.", "Tu n'as qu'un ressenti à ce stade : commence par écouter et en parler à ton collègue."],
        ['a', "Tu les écoutes et tu leur conseilles d'en parler elles-mêmes au professeur de mathématiques.", "L'écoute est là, mais c'est à toi, adulte, de faire le lien avec ton collègue."],
        ['p', "Tu les écoutes, tu recueilles des faits précis, puis tu en parles avec ton collègue, et à la direction si rien ne change.", "Tu prends leur parole au sérieux sans juger ton collègue à la hâte, et tu gardes une suite possible."]
      ]),
      grille: {
        valeurs: "Égalité filles-garçons, loyauté envers les collègues.",
        cadre: "Mission de l'école de favoriser l'égalité entre filles et garçons (article L121-1 du Code de l'éducation) ; rôle de coordination du professeur principal.",
        immediat: "Écouter, recueillir des faits.", moyen: "Échange entre collègues, direction si besoin.",
        acteurs: "Collègue concerné, chef d'établissement, référent égalité.", prevention: "Réflexion d'équipe sur la répartition de la parole en classe."
      },
      scene: { decor: 'salle_classe', type: 'interpellation', cible: 6, groupe: [7, 8], ambiance: 'calme', travail: false,
        intro: [{ qui: 'cible', txt: "En maths, il n'interroge jamais les filles.", t: 800 }],
        repliques: REP({ A: ['Il a ses raisons. Levez la main.', 'On le fait déjà...'], B: ['Je vais le signaler à la direction.', 'Euh... d\'accord.'], C: ['Parlez-lui vous-mêmes.', 'Il va mal le prendre...'], D: ["Racontez-moi des exemples précis. J'en parlerai avec lui.", 'Merci.'] }) }
    },
    {
      id: 'marche-climat', cat: 'valeurs', titre: 'Des éco-délégués veulent déplacer un cours pour une marche pour le climat',
      tags: ['lycée'], source: SVT,
      texte: "Des éco-délégués te demandent de déplacer ton cours de vendredi pour que la classe puisse participer à une marche pour le climat organisée en ville.",
      choix: C([
        ['p', "Tu refuses de déplacer le cours : l'assiduité s'impose et tu restes neutre. Tu les aides à monter un projet au lycée avec le CVL.", "Neutralité et obligation d'assiduité respectées, et leur engagement trouve une place dans l'établissement."],
        ['e', "Tu acceptes et tu les accompagnes à la marche, puisque la cause est juste.", "Emmener des élèves à une manifestation pendant le temps scolaire est contraire à la neutralité et à l'assiduité."],
        ['a', "Tu refuses en leur rappelant simplement que l'assiduité est obligatoire.", "Le refus est juste, mais leur engagement mérite une proposition dans le cadre du lycée."],
        ['e', "Tu acceptes de ne pas noter les absents ce jour-là.", "Tu couvres des absences : l'assiduité est une obligation, et l'appel n'est pas négociable."]
      ]),
      grille: {
        valeurs: "Neutralité, assiduité, engagement citoyen des élèves.",
        cadre: "Obligation d'assiduité (article L511-1 du Code de l'éducation) ; neutralité des agents ; rôle des éco-délégués et du CVL dans les projets de développement durable.",
        immediat: "Refus expliqué.", moyen: "Projet dans l'établissement avec les éco-délégués et le CVL.",
        acteurs: "CVL, CPE, référent développement durable.", prevention: "Faire vivre les instances de démocratie lycéenne."
      },
      scene: { decor: 'salle_classe2', type: 'interpellation', cible: 8, groupe: [7, 9], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Vous pouvez déplacer le cours de vendredi ? Il y a la marche !', t: 800 }],
        repliques: REP({ A: ["Non, le cours a lieu. Montons plutôt un projet au lycée.", "D'accord, on en parle au CVL."], B: ["Allez, je viens avec vous !", 'Trop bien !'], C: ["Non, l'assiduité est obligatoire.", 'Dommage...'], D: ["Je ne noterai pas les absents.", 'Merci !'] }) }
    },
    {
      id: 'article-collegue', cat: 'deontologie', titre: 'Des élèves publient un article moqueur sur un collègue',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Tu es professeur principal. Des élèves de ta classe ont publié en ligne un article sur un de tes collègues, avec sa photo trouvée sur Internet. Les commentaires sont insultants.",
      choix: C([
        ['a', "Tu demandes aux élèves de supprimer l'article et tu les préviens qu'ils risquent une sanction.", "Le retrait est urgent, mais ton collègue et la direction doivent être informés."],
        ['e', "Tu laisses faire : ce qui se passe en dehors du lycée ne te regarde pas.", "Les faits visent un personnel en raison de ses fonctions : l'établissement doit réagir."],
        ['p', "Tu préviens ton collègue et la direction, tu gardes une capture de la page et tu demandes le retrait. Tu travailles ensuite avec la classe.", "Le collègue est protégé, les preuves sont conservées et la suite est décidée par la direction."],
        ['e', "Tu publies un commentaire sous l'article pour défendre ton collègue.", "Tu entres dans l'échange public au lieu de faire retirer le contenu."]
      ]),
      grille: {
        valeurs: "Respect des personnels, droit à l'image, usage responsable du numérique.",
        cadre: "Droit à l'image et injures en ligne ; protection fonctionnelle de l'agent attaqué en raison de ses fonctions (Code général de la fonction publique, articles L134-1 et suivants), demandée par l'agent ; procédure disciplinaire.",
        immediat: "Informer le collègue et la direction, conserver les preuves.", moyen: "Retrait du contenu, procédure disciplinaire, protection fonctionnelle si le collègue la demande.",
        acteurs: "Collègue, chef d'établissement, CPE.", prevention: "Éducation aux médias et à l'information."
      },
      scene: { decor: 'salle_classe', type: 'telephone', cible: 3, groupe: [2, 4], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: "Regarde les commentaires, c'est trop drôle !", t: 800 }],
        repliques: REP({ A: ['Supprimez ça, sinon sanction.', "C'est juste pour rire..."], B: ['...', 'Hahaha !'], C: ["Je préviens votre professeur et la direction. Ça s'arrête.", 'Oh non...'], D: ['(Tu écris un commentaire.)', 'Il nous répond !'] }) }
    },
    {
      id: 'bandeau-sortie', cat: 'valeurs', titre: 'Deux élèves montent dans le bus de la sortie avec un bandeau couvrant leurs cheveux',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Départ d'une sortie scolaire. Au moment de monter dans le bus, tu remarques que deux élèves portent un bandeau qui couvre entièrement leurs cheveux, ce qu'elles ne font pas au collège.",
      choix: C([
        ['e', "Tu refuses qu'elles montent dans le bus et tu les renvoies en classe sans explication.", "Tu sanctionnes sans dialogue : la loi impose d'abord un échange avec l'élève."],
        ['e', "Tu laisses faire : en dehors du collège, la loi de 2004 ne s'applique pas.", "La loi s'applique aussi aux sorties organisées par l'établissement."],
        ['p', "Tu leur parles à part, sans présumer de la raison, et tu rappelles la règle si c'est un signe religieux. Si elles refusent de l'enlever, la direction décide.", "Dialogue préalable, rappel de la loi qui s'applique aussi en sortie, et décision par la direction."],
        ['a', "Tu leur demandes devant le groupe d'enlever le bandeau, puisque la loi s'applique aussi en sortie.", "La règle est juste, mais le faire devant tout le monde peut humilier et braquer : un échange à part vaut mieux."]
      ]),
      grille: {
        valeurs: "Laïcité, liberté de conscience, dialogue.",
        cadre: "Loi du 15 mars 2004 (article L141-5-1 du Code de l'éducation) : elle s'applique aux activités placées sous la responsabilité de l'établissement, y compris les sorties (circulaire du 18 mai 2004) ; dialogue obligatoire avant toute procédure disciplinaire.",
        immediat: "Échange à part, sans présumer.", moyen: "Décision et suivi par la direction, appui de l'équipe académique laïcité.",
        acteurs: "Chef d'établissement, CPE, référent laïcité.", prevention: "Rappeler les règles de la sortie aux élèves et aux familles avant le départ."
      },
      scene: { decor: 'cour', type: 'interpellation', cible: 4, groupe: [5], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'On peut monter, madame ?', t: 800 }],
        repliques: REP({ A: ['Vous ne montez pas. Retournez en classe.', 'Mais pourquoi ?'], B: ['Montez.', 'Merci !'], C: ['Je peux vous parler deux minutes, à part ?', "Oui..."], D: ['Enlevez vos bandeaux, tout de suite.', '...'] }) }
    },
    {
      id: 'violence-filmee', cat: 'securite', titre: 'Un élève en frappe un autre pendant que d\'autres filment',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "À l'intercours, tu vois un élève frapper un camarade au sol pendant que plusieurs élèves autour filment la scène avec leur téléphone.",
      choix: C([
        ['e', "Tu demandes aux élèves de t'envoyer leurs vidéos pour pouvoir prouver les faits.", "Tu fais circuler davantage les images : la direction gérera les preuves."],
        ['p', "Tu fais cesser les coups en appelant d'autres adultes, tu mets la victime à l'abri, tu demandes d'arrêter de filmer et tu fais un rapport à la direction.", "Faire cesser la violence et protéger la victime d'abord, puis transmettre : filmer et diffuser ces images est aussi un délit."],
        ['a', "Tu sépares les élèves et tu emmènes la victime à l'infirmerie.", "C'est l'essentiel, mais les vidéos doivent cesser et les faits remonter à la direction."],
        ['e', "Tu confisques de force les téléphones de tous ceux qui filment.", "Arracher des téléphones crée un nouveau conflit : la priorité est la victime."]
      ]),
      grille: {
        valeurs: "Intégrité physique, protection des élèves, usage responsable du numérique.",
        cadre: "Enregistrer et diffuser des images de violences est un délit (article 222-33-3 du Code pénal) ; procédure disciplinaire obligatoire en cas de violence physique (article R421-10 du Code de l'éducation).",
        immediat: "Faire cesser, protéger, appeler de l'aide.", moyen: "Rapport écrit, retrait des vidéos, procédure disciplinaire.",
        acteurs: "Vie scolaire, CPE, chef d'établissement, infirmière.", prevention: "Programme pHARe, éducation au numérique."
      },
      scene: { decor: 'couloir', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5, 6], ambiance: 'agitation',
        intro: [{ qui: 2, txt: 'Filme, filme !', t: 600 }],
        repliques: REP({ A: ['Envoyez-moi vos vidéos.', 'Je la poste aussi ?', 2], B: ["Stop ! On arrête de filmer. Toi, viens avec moi.", '...'], C: ["On se sépare. Toi, à l'infirmerie.", 'Ils filment encore...', 2], D: ['Donnez-moi ces téléphones !', 'Lâchez-moi !', 2] }) }
    },
    {
      id: 'zero-bavardage', cat: 'deontologie', titre: 'Des parents te disent qu\'un collègue met zéro aux bavards',
      tags: ['collège', 'lycée'], source: SVT,
      texte: "Tu prépares le conseil de classe. Des parents délégués te signalent qu'un collègue met des zéros aux élèves qui bavardent, et que ces zéros comptent dans la moyenne.",
      choix: C([
        ['e', "Tu leur réponds que chaque professeur est libre de sa façon de noter.", "La liberté pédagogique ne permet pas de noter un comportement."],
        ['a', "Tu leur rappelles que c'est interdit et tu promets que ces zéros seront retirés.", "La règle est juste, mais tu ne peux pas décider à la place de ton collègue : parle-lui d'abord."],
        ['e', "Tu évoques la pratique de ton collègue pendant le conseil de classe, devant tout le monde.", "Tu mets ton collègue en cause publiquement au lieu d'en parler avec lui."],
        ['p', "Tu les remercies sans désavouer ton collègue, tu lui en parles en rappelant que la note ne sanctionne pas un comportement, puis la direction si besoin.", "Tu rappelles la règle par le dialogue entre collègues, avec la direction en appui si la pratique continue."]
      ]),
      grille: {
        valeurs: "Équité de l'évaluation, loyauté envers les collègues.",
        cadre: "Circulaire du 27 mai 2014 : on distingue les punitions de l'évaluation du travail ; on ne peut pas baisser une note pour un comportement, et les zéros punitifs sont proscrits.",
        immediat: "Écouter sans désavouer.", moyen: "Échange avec le collègue, puis la direction si besoin.",
        acteurs: "Collègue concerné, chef d'établissement.", prevention: "Harmoniser les pratiques d'évaluation et de punition en équipe."
      },
      scene: { decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'visiteur', txt: 'Il met zéro à ceux qui bavardent, et ça compte !', t: 700 }],
        repliques: REP({ A: ['Chacun note comme il veut.', 'Vraiment ?', 'visiteur'], B: ['Ces zéros seront retirés, promis.', 'Parfait.', 'visiteur'], C: ['J\'en parlerai au conseil de classe.', 'Devant tout le monde ?', 'visiteur'], D: ['Merci. Je vais en parler avec mon collègue.', "D'accord, merci.", 'visiteur'] }) }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
