// Lot 3 : « Discriminations et harcèlement » et « Bien-être et protection de l'élève ».
// Cadre réglementaire vérifié dans docs/veille-reglementaire.md (décembre 2026).

(() => {
  const CREE = 'Cas créé (cadre vérifié dans la veille réglementaire de décembre 2026)';
  const PAGE5 = "devenirenseignant.gouv.fr : épreuve d'entretien des concours à bac + 5, exemples de mises en situation";
  const BAC3 = "devenirenseignant.gouv.fr : exemples de questions pour l'épreuve d'entretien (concours à bac + 3)";
  const DOC25 = 'Rapport du jury CAPES externe de documentation, session 2025';
  const COIF24 = 'Rapport du jury CAPLP coiffure, session 2024';
  const HR25 = 'Rapport du jury CAPLP hôtellerie-restauration, session 2025';
  const CPE25 = 'Rapport du jury du concours de CPE, session 2025';
  const NICE25 = 'Rapport du jury CRPE, académie de Nice, session 2025 (situation adaptée au second degré)';
  const HARC = "délit de harcèlement scolaire (loi du 2 mars 2022, article 222-33-2-3 du Code pénal) ; programme pHARe et équipe ressource de l'établissement ; 3018, numéro national unique contre le harcèlement et le cyberharcèlement";
  const DISCI = "procédure disciplinaire obligatoire en cas d'acte grave envers un élève (article R421-10 du Code de l'éducation)";
  const RACISME = "vademecum « Agir contre le racisme et l'antisémitisme » (mis à jour en 2026)";
  const EGAL = "mission de l'école de favoriser l'égalité entre les femmes et les hommes et de lutter contre les discriminations (article L121-1 du Code de l'éducation)";
  const PROT = "protection de l'enfance : information préoccupante transmise à la CRIP du département, signalement au procureur de la République en cas de danger grave et immédiat (article 40 du Code de procédure pénale) ; 119 Allô enfance en danger";

  const lot = [

    // =============== DISCRIMINATIONS ET HARCÈLEMENT ===============
    {
      id: 'note-discrimination', cat: 'discriminations', titre: '« Vous me discriminez à cause de mes origines »',
      tags: ['collège', 'lycée'], source: PAGE5,
      texte: "En rendant une évaluation, un élève conteste sa note devant la classe : « Vous me mettez toujours des mauvaises notes parce que je suis d'origine étrangère. Ça fait longtemps que ça dure. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu gardes ton calme, tu proposes de reprendre la copie avec lui en fin d'heure en lui montrant les critères d'évaluation, et tu prends au sérieux son sentiment d'injustice ; tu en informes ensuite le professeur principal.",
          fb: "L'accusation est grave et doit être examinée sereinement. Des critères explicites montrent l'objectivité de la note, et écouter le sentiment d'injustice évite qu'il s'enracine." },
        { k: 'B', v: 'eviter', t: 'Tu t\'indignes devant la classe : tu n\'es pas raciste.',
          fb: "Se défendre publiquement transforme l'échange en affrontement, sans examiner la copie." },
        { k: 'C', v: 'eviter', t: 'Tu remontes sa note pour éviter les ennuis.',
          fb: "Changer une note sous la pression laisse croire que l'accusation était fondée et rompt l'équité avec les autres élèves." },
        { k: 'D', v: 'acceptable', t: 'Tu lui dis de voir ça avec ses parents s\'il n\'est pas content.',
          fb: "La famille peut être associée, mais c'est d'abord à toi d'expliquer la note avec des critères clairs." }
      ],
      grille: {
        valeurs: 'Égalité, non-discrimination, transparence de l\'évaluation.',
        cadre: EGAL + " ; Référentiel des compétences professionnelles (évaluer les progrès et les acquis des élèves).",
        immediat: 'Calme, proposition d\'entretien, critères d\'évaluation.',
        moyen: 'Entretien, information du professeur principal ; si le sentiment persiste, échange avec la famille.',
        acteurs: 'Professeur principal, CPE, famille.',
        prevention: 'Grilles d\'évaluation communiquées avant chaque évaluation.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 4, colere: true, groupe: [3, 5], ambiance: 'silence_tendu', travail: false,
        intro: [{ qui: 'cible', txt: 'Vous me notez mal à cause de mes origines.', t: 900 }],
        repliques: {
          A: { p: 'On reprend ta copie ensemble à la fin, avec les critères.', r: 'D\'accord, on verra.' },
          B: { p: 'Je ne suis pas raciste, comment oses-tu ?', r: 'Vous voyez, vous criez.' },
          C: { p: 'Bon, je te mets deux points de plus.', r: 'Moi aussi je veux deux points !', qui: 5 },
          D: { p: 'Vois ça avec tes parents.', r: 'Ils vont venir, vous allez voir.' }
        }
      }
    },

    {
      id: 'binome-hygiene', cat: 'discriminations', titre: 'Refus de travailler en binôme pour un problème d\'hygiène',
      tags: ['lycée pro', 'coiffure'], source: COIF24,
      texte: "En atelier, tu formes des binômes. Une élève refuse ostensiblement de travailler avec un camarade : « Il sent mauvais, je me mets pas avec lui. » Le camarade baisse la tête, plusieurs élèves rient.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu recadres immédiatement les moqueries et tu maintiens les binômes, puis tu échanges discrètement avec l'élève refusant ; séparément et avec tact, tu fais le point avec le camarade et tu sollicites l'infirmier ou l'assistant social si besoin.",
          fb: "Tu protèges l'élève visé d'une humiliation publique et tu ne valides pas le rejet. La question de l'hygiène, réelle ou non, se traite à part, discrètement, avec les bons interlocuteurs." },
        { k: 'B', v: 'eviter', t: 'Tu changes les binômes pour éviter le conflit.',
          fb: "Tu valides le rejet public d'un élève, qui se retrouve encore plus isolé." },
        { k: 'C', v: 'eviter', t: 'Tu dis à l\'élève visé, devant la classe, qu\'il doit faire attention à son hygiène.',
          fb: "Tu ajoutes une humiliation publique à la première. Ce sujet ne se traite jamais devant les autres." },
        { k: 'D', v: 'acceptable', t: 'Tu maintiens les binômes et tu reprends le cours, sans plus.',
          fb: "Tu ne cèdes pas au rejet, mais les moqueries et la situation de l'élève visé restent sans suite." }
      ],
      grille: {
        valeurs: 'Respect, dignité, refus de l\'exclusion.',
        cadre: EGAL + " ; règlement intérieur (respect d'autrui).",
        immediat: 'Recadrer les moqueries, maintenir le cadre.',
        moyen: 'Entretiens séparés, infirmier ou assistant social, vigilance sur un éventuel isolement.',
        acteurs: 'Infirmier, assistant social, CPE, professeur principal.',
        prevention: 'Composer les binômes selon des règles connues et tournantes.'
      },
      scene: {
        decor: 'salon', type: 'interpellation', cible: 2, cible2: 3, groupe: [1, 4], ambiance: 'bavardage',
        intro: [{ qui: 'cible', txt: 'Je me mets pas avec lui, il sent mauvais.', t: 900 }],
        repliques: {
          A: { p: 'Les binômes restent. Et on ne se moque de personne ici.', r: '... d\'accord.' },
          B: { p: 'Bon, change de binôme.', r: 'Personne veut de moi.', qui: 'cible2' },
          C: { p: 'Il faudrait faire attention à ton hygiène.', r: '...', qui: 'cible2' },
          D: { p: 'Les binômes restent, on travaille.', r: 'Pfff.' }
        }
      }
    },

    {
      id: 'refus-aide-orientation', cat: 'discriminations', titre: 'Refus d\'être aidé par un camarade à cause de son orientation sexuelle',
      tags: ['collège', 'lycée'], source: PAGE5,
      texte: "Dans un dispositif de tutorat entre élèves, un élève refuse d'être aidé par son camarade tuteur : « Je veux pas qu'il m'aide, il est gay. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu signifies immédiatement que ce rejet est discriminatoire et inacceptable, tu protèges le tuteur, puis tu reprends la situation en entretien avec l'élève, avec le CPE, et tu donnes la suite prévue par le règlement intérieur.",
          fb: "Le rejet fondé sur l'orientation sexuelle est une discrimination. La réaction doit être nette, protéger l'élève visé et ouvrir un travail éducatif." },
        { k: 'B', v: 'eviter', t: 'Tu changes de tuteur, pour ne pas faire d\'histoire.',
          fb: "Tu donnes raison à la discrimination et tu exposes le tuteur au rejet de toute la classe." },
        { k: 'C', v: 'eviter', t: 'Tu ignores le propos et tu rappelles juste qu\'il faut travailler.',
          fb: "Le propos homophobe reste sans réponse : l'élève visé et toute la classe retiennent qu'il est toléré." },
        { k: 'D', v: 'acceptable', t: 'Tu recadres l\'élève, sans en parler ensuite à personne.',
          fb: "La réaction immédiate est juste, mais l'élève visé a besoin d'un suivi, et l'équipe doit être informée en cas de récidive." }
      ],
      grille: {
        valeurs: 'Égalité, lutte contre l\'homophobie et les discriminations, respect de la personne.',
        cadre: EGAL + " ; règlement intérieur ; procédure disciplinaire possible.",
        immediat: 'Réaction nette, protection de l\'élève visé.',
        moyen: 'Entretien, CPE, suivi de l\'élève visé, travail éducatif.',
        acteurs: 'CPE, professeur principal, infirmier, référent égalité.',
        prevention: 'Actions de prévention contre les LGBTphobies, rôle des élèves ambassadeurs.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 8, cible2: 7, groupe: [9], ambiance: 'silence_tendu',
        intro: [{ qui: 'cible', txt: 'Je veux pas qu\'il m\'aide, il est gay.', t: 900 }],
        repliques: {
          A: { p: 'Ce propos est discriminatoire. On en reparle avec le CPE.', r: '...' },
          B: { p: 'Bon, je te donne un autre tuteur.', r: '...', qui: 'cible2' },
          C: { p: 'Au travail, tout le monde.', r: 'Hahaha.', qui: 9 },
          D: { p: 'On ne parle pas comme ça.', r: 'C\'est bon...' }
        }
      }
    },

    {
      id: 'bus-fille', cat: 'discriminations', titre: 'Un élève refuse de s\'asseoir à côté d\'une fille',
      tags: ['collège', 'sortie scolaire'], source: DOC25,
      texte: "Lors d'une sortie, la seule place restante dans le bus est à côté d'une élève. Un garçon refuse de s'y asseoir « parce que c'est une fille ».",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lui demandes calmement de s'asseoir à la place restante, en rappelant que filles et garçons sont égaux et que la mixité est la règle à l'école, puis tu reprends la question avec lui au retour et tu en informes le CPE.",
          fb: "La mixité n'est pas négociable. La règle est appliquée sans drame, et la discussion de fond vient ensuite, au calme." },
        { k: 'B', v: 'eviter', t: 'Tu demandes à un autre garçon d\'échanger sa place.',
          fb: "Tu organises la séparation que l'élève exigeait, devant toute la classe." },
        { k: 'C', v: 'eviter', t: 'Tu le laisses debout dans l\'allée.',
          fb: "C'est dangereux et interdit : tous les élèves doivent être assis et attachés." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'obliges à s\'asseoir, sans explication.',
          fb: "La règle est respectée, mais sans explication l'élève n'en comprend pas le sens." }
      ],
      grille: {
        valeurs: 'Égalité filles-garçons, mixité, sécurité.',
        cadre: EGAL + ' ; règles de sécurité du transport.',
        immediat: 'Appliquer la règle calmement.',
        moyen: 'Entretien au retour, CPE, famille si nécessaire.',
        acteurs: 'CPE, professeur principal, famille.',
        prevention: 'Places attribuées à l\'avance pour les sorties.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 5, cible2: 4, groupe: [10], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'Je m\'assois pas à côté d\'une fille.', t: 900 }],
        repliques: {
          A: { p: 'Assieds-toi, la mixité est la règle. On en reparle au retour.', r: 'Bon...' },
          B: { p: 'Qui veut échanger sa place ?', r: 'Moi je veux pas non plus !', qui: 10 },
          C: { p: 'Reste debout alors.', r: 'Il a pas le droit, c\'est dangereux !', qui: 'cible2' },
          D: { p: 'Assis !', r: 'Pourquoi ?' }
        }
      }
    },

    {
      id: 'jugee-par-fille', cat: 'discriminations', titre: 'Des garçons refusent d\'être jugés par une fille',
      tags: ['collège', 'EPS'], source: PAGE5,
      texte: "En EPS, tu désignes une fille et un garçon comme juges d'un match. Plusieurs garçons protestent : « On veut pas être jugés par une fille. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu maintiens tes juges, tu rappelles que le rôle de juge est attribué selon des règles, pas selon le sexe, et tu prévois un temps de retour sur ces propos en fin de séance.",
          fb: "Revenir sur ton choix validerait le stéréotype. Maintenir la décision et en expliquer le sens fait progresser l'égalité concrètement." },
        { k: 'B', v: 'eviter', t: 'Tu nommes deux garçons pour calmer le jeu.',
          fb: "Tu cèdes à un propos sexiste et tu retires à l'élève un rôle qu'elle méritait." },
        { k: 'C', v: 'acceptable', t: 'Tu maintiens les juges sans rien dire de plus.',
          fb: "La décision est juste, mais le propos sexiste reste sans réponse éducative." },
        { k: 'D', v: 'eviter', t: 'Tu exclus du match tous les garçons qui ont protesté.',
          fb: "La réaction est disproportionnée et collective, et ne fait rien comprendre." }
      ],
      grille: {
        valeurs: 'Égalité entre filles et garçons, respect des rôles.',
        cadre: EGAL + ' ; punitions individualisées (circulaire du 27 mai 2014).',
        immediat: 'Maintenir la décision.',
        moyen: 'Retour en fin de séance, travail sur les stéréotypes.',
        acteurs: 'Collègues d\'EPS, référent égalité.',
        prevention: 'Rotation systématique et mixte des rôles sociaux (juge, arbitre, capitaine).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 9, cible2: 10, groupe: [8, 11], ambiance: 'agitation', travail: false,
        intro: [{ qui: 'cible', txt: 'On veut pas être jugés par une fille !', t: 900 }],
        repliques: {
          A: { p: 'Les juges restent. On en reparle à la fin.', r: 'Bon, d\'accord.' },
          B: { p: 'OK, deux garçons alors.', r: 'Et moi, je juge plus ?', qui: 'cible2' },
          C: { p: 'Les juges restent.', r: 'Pfff.' },
          D: { p: 'Vous êtes tous exclus du match !', r: 'Mais j\'ai rien dit moi !', qui: 11 }
        }
      }
    },

    {
      id: 'insulte-homophobe-lp', cat: 'discriminations', titre: 'Insulte homophobe pendant une mise en situation professionnelle',
      tags: ['lycée pro'], source: BAC3,
      texte: "Pendant une mise en situation professionnelle en lycée professionnel, un élève lance une insulte homophobe à un camarade qui joue le rôle du client.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu arrêtes l'activité, tu signifies que l'insulte homophobe est inacceptable et qu'elle aura une suite, tu t'assures que l'élève visé va bien, puis tu rédiges un rapport et tu informes le CPE.",
          fb: "Une insulte homophobe est une atteinte à la dignité et peut constituer une infraction. Elle appelle une réaction immédiate, la protection de la victime et une suite disciplinaire." },
        { k: 'B', v: 'eviter', t: 'Tu fais comme si c\'était une blague et tu continues.',
          fb: "Banaliser l'insulte, c'est laisser la victime seule et autoriser la répétition." },
        { k: 'C', v: 'acceptable', t: 'Tu fais présenter des excuses sur le moment et tu continues.',
          fb: "Les excuses sont un début, mais l'insulte doit être signalée pour qu'une suite éducative et disciplinaire soit donnée." },
        { k: 'D', v: 'eviter', t: 'Tu expliques que ce genre de propos est fréquent en entreprise et qu\'il faut s\'endurcir.',
          fb: "C'est faux et dangereux : l'insulte homophobe est condamnable partout, y compris au travail." }
      ],
      grille: {
        valeurs: 'Dignité, lutte contre l\'homophobie, respect.',
        cadre: EGAL + ' ; ' + DISCI + ' ; règlement intérieur.',
        immediat: 'Arrêt, réaction nette, attention portée à la victime.',
        moyen: 'Rapport, CPE, suite disciplinaire, travail éducatif.',
        acteurs: 'CPE, chef d\'établissement, infirmier, familles.',
        prevention: 'Rappeler les règles de respect au début des mises en situation professionnelles.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 3, cible2: 4, groupe: [2, 5], ambiance: 'silence_tendu',
        intro: [{ qui: 'cible', txt: 'T\'es qu\'un sale ***.', t: 900 }],
        repliques: {
          A: { p: 'Stop. C\'est inacceptable et il y aura une suite. Ça va, toi ?', r: 'Ça va... merci.', qui: 'cible2' },
          B: { p: 'Haha, on continue.', r: '...', qui: 'cible2' },
          C: { p: 'Tu t\'excuses, et on reprend.', r: 'Pardon...' },
          D: { p: 'En entreprise, faudra t\'endurcir.', r: '...', qui: 'cible2' }
        }
      }
    },

    {
      id: 'propos-racistes-couloir', cat: 'discriminations', titre: 'Propos racistes entendus dans le couloir',
      tags: ['lycée'], source: PAGE5,
      texte: "Entre deux cours, tu entends un élève d'une de tes classes tenir des propos racistes et haineux à un autre élève, dans le couloir.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu interviens tout de suite : tu fais cesser les propos, tu signifies qu'ils sont inacceptables, tu t'assures que la victime va bien, puis tu signales les faits par écrit au CPE et au chef d'établissement.",
          fb: "Hors de ta classe, tu restes un adulte de l'établissement. Les propos racistes appellent une réaction immédiate, un signalement et une suite disciplinaire." },
        { k: 'B', v: 'eviter', t: 'Tu passes ton chemin : ce n\'est pas ta classe en ce moment.',
          fb: "Tout membre de la communauté éducative doit intervenir. Passer son chemin laisse la victime seule." },
        { k: 'C', v: 'acceptable', t: 'Tu fais cesser les propos et tu en reparleras à l\'élève lors de ton prochain cours.',
          fb: "L'intervention immédiate est juste, mais des propos racistes doivent être signalés à l'équipe de direction." },
        { k: 'D', v: 'eviter', t: 'Tu demandes à la victime de ne pas y faire attention.',
          fb: "Minimiser l'atteinte revient à la faire porter à la victime." }
      ],
      grille: {
        valeurs: 'Dignité, égalité, lutte contre le racisme.',
        cadre: RACISME + ' ; ' + DISCI + ' ; signalement au procureur possible pour les infractions (article 40 du Code de procédure pénale).',
        immediat: 'Faire cesser, soutenir la victime.',
        moyen: 'Signalement écrit, suite disciplinaire, accompagnement de la victime.',
        acteurs: 'CPE, chef d\'établissement, infirmier, familles.',
        prevention: 'Actions éducatives contre le racisme et l\'antisémitisme.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 3, cible2: 4, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Retourne dans ton pays, toi !', t: 900 }],
        repliques: {
          A: { p: 'Ça suffit ! C\'est inacceptable. Ça va, toi ? Je signale.', r: 'Merci...', qui: 'cible2' },
          B: { p: '...', r: '...', qui: 'cible2' },
          C: { p: 'Arrête ça. On en reparlera en cours.', r: 'C\'était pour rire.' },
          D: { p: 'Ne fais pas attention.', r: 'C\'est facile à dire...', qui: 'cible2' }
        }
      }
    },

    {
      id: 'moqueries-poids', cat: 'discriminations', titre: 'Moqueries sur le poids d\'un élève',
      tags: ['lycée pro'], source: HR25,
      texte: "Dans la cour, tu vois un groupe d'élèves tenir des propos blessants à un camarade en surpoids. D'après des collègues, ce n'est pas la première fois.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu interviens, tu fais cesser les moqueries, tu t'assures que l'élève visé va bien, puis tu signales la situation au CPE : la répétition peut relever du harcèlement et doit être prise en charge par l'équipe ressource pHARe.",
          fb: "La répétition change tout : ce peut être du harcèlement. L'équipe ressource pHARe sait traiter ces situations avec méthode." },
        { k: 'B', v: 'eviter', t: 'Tu n\'interviens pas, ce sont des histoires d\'élèves.',
          fb: "Ne rien faire, c'est laisser se poursuivre ce qui ressemble à du harcèlement." },
        { k: 'C', v: 'acceptable', t: 'Tu disperses le groupe, sans signaler.',
          fb: "Le moment est réglé, mais des moqueries répétées doivent remonter à l'équipe." },
        { k: 'D', v: 'eviter', t: 'Tu conseilles à l\'élève visé de répondre aux moqueries pour se faire respecter.',
          fb: "La responsabilité n'est pas à la victime, et ce conseil peut aggraver la situation." }
      ],
      grille: {
        valeurs: 'Dignité, refus des discriminations liées à l\'apparence, protection.',
        cadre: HARC + '.',
        immediat: 'Faire cesser, soutenir.',
        moyen: 'Signalement au CPE, prise en charge par l\'équipe ressource pHARe.',
        acteurs: 'CPE, équipe ressource pHARe, infirmier, familles.',
        prevention: 'Élèves ambassadeurs, actions de sensibilisation.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 9, cible2: 10, groupe: [8, 11], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 8, txt: 'Hé, attention, tu vas casser la chaise !', t: 900 }],
        repliques: {
          A: { p: 'Ça suffit. Ça va ? Je préviens le CPE.', r: 'Merci...', qui: 'cible2' },
          B: { p: '...', r: 'Hahaha !', qui: 8 },
          C: { p: 'Allez, dispersez-vous.', r: 'On se retrouve plus tard...', qui: 8 },
          D: { p: 'Réponds-leur, fais-toi respecter.', r: 'Je peux pas...', qui: 'cible2' }
        }
      }
    },

    {
      id: 'moqueries-handicap', cat: 'discriminations', titre: 'Moqueries envers un élève en situation de handicap',
      tags: ['lycée pro'], source: HR25,
      texte: "Dans le couloir qui mène à la cantine, un groupe imite la démarche d'un élève en situation de handicap et se moque de lui.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu fais cesser immédiatement, tu signifies la gravité de ces moqueries, tu t'assures que l'élève visé va bien et tu signales par écrit au CPE pour une suite disciplinaire et éducative.",
          fb: "Se moquer d'un handicap est une atteinte à la dignité et une discrimination. La victime doit être protégée et les auteurs recevoir une réponse." },
        { k: 'B', v: 'eviter', t: 'Tu leur dis gentiment que « ce n\'est pas sympa ».',
          fb: "La réponse ne mesure pas la gravité des faits et ne protège pas l'élève." },
        { k: 'C', v: 'acceptable', t: 'Tu fais cesser et tu donnes une punition sur place, sans signaler.',
          fb: "La réaction est juste, mais l'équipe doit savoir, pour protéger l'élève dans la durée." },
        { k: 'D', v: 'eviter', t: 'Tu en parles à l\'élève visé pour qu\'il évite ce couloir.',
          fb: "C'est demander à la victime de s'adapter à la place des auteurs." }
      ],
      grille: {
        valeurs: 'Dignité, inclusion, non-discrimination.',
        cadre: EGAL + " ; loi du 11 février 2005 pour l'égalité des droits et des chances des personnes handicapées ; " + DISCI + '.',
        immediat: 'Faire cesser, soutenir la victime.',
        moyen: 'Signalement, suite disciplinaire, travail éducatif sur le handicap.',
        acteurs: 'CPE, chef d\'établissement, enseignant référent, familles.',
        prevention: 'Actions de sensibilisation au handicap.'
      },
      scene: {
        decor: 'salle_classe', type: 'conflit', cible: 3, cible2: 4, groupe: [2], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 2, txt: 'Regardez, je marche comme lui !', t: 900 }],
        repliques: {
          A: { p: 'Stop. C\'est grave, et ce sera signalé. Ça va, toi ?', r: 'Oui... merci.', qui: 'cible2' },
          B: { p: 'Ce n\'est pas très sympa, les garçons.', r: 'On rigole juste !', qui: 2 },
          C: { p: 'Une heure de retenue pour vous.', r: 'Pour une blague ?', qui: 2 },
          D: { p: 'Évite ce couloir, ce sera plus simple.', r: 'C\'est moi qui dois me cacher ?', qui: 'cible2' }
        }
      }
    },

    {
      id: 'harcelement-photo-intime', cat: 'discriminations', titre: 'Harcelée en ligne pour avoir refusé d\'envoyer une photo intime',
      tags: ['collège', 'lycée'], source: PAGE5,
      texte: "Une élève vient te voir en fin de cours : depuis qu'elle a refusé d'envoyer une photo intime à un garçon et critiqué l'attitude de certains, elle est insultée et menacée en ligne.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes, tu la crois, tu lui dis qu'elle a bien fait de parler, tu ne lui demandes pas de te montrer les messages, et tu alertes le jour même le CPE et le chef d'établissement ; tu lui indiques le 3018, qui peut aussi faire retirer des contenus.",
          fb: "La priorité est de protéger l'élève et d'activer l'équipe : cyberharcèlement et menaces peuvent constituer des délits. Le 3018 aide les victimes et peut obtenir le retrait de contenus." },
        { k: 'B', v: 'eviter', t: 'Tu lui conseilles de bloquer les comptes et de ne plus y penser.',
          fb: "Bloquer peut aider, mais la laisser seule face au harcèlement, sans alerter, la met en danger." },
        { k: 'C', v: 'eviter', t: 'Tu convoques toi-même les garçons pour régler l\'affaire.',
          fb: "Agir seul peut aggraver les représailles et nuire à la procédure. C'est une affaire pour l'équipe et la direction." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'orientes vers le CPE, sans plus.',
          fb: "L'orientation est bonne, mais assure-toi que l'alerte est faite le jour même et que l'élève se sent soutenue." }
      ],
      grille: {
        valeurs: 'Protection, dignité, égalité filles-garçons, respect du consentement.',
        cadre: HARC + ' ; signalement au procureur possible pour les menaces (article 40 du Code de procédure pénale).',
        immediat: 'Écoute, alerte le jour même, information sur le 3018.',
        moyen: 'Prise en charge par l\'équipe ressource pHARe, la direction et, si besoin, signalement judiciaire.',
        acteurs: 'CPE, chef d\'établissement, équipe ressource pHARe, infirmier, assistant social, familles.',
        prevention: 'Éducation au consentement et aux usages numériques (EVARS, EMI).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 0, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'On m\'insulte et on me menace en ligne...', t: 900 }],
        repliques: {
          A: { p: 'Tu as bien fait de m\'en parler. On prévient le CPE maintenant.', r: 'Merci... j\'avais peur.' },
          B: { p: 'Bloque-les et n\'y pense plus.', r: 'Ils créent d\'autres comptes...' },
          C: { p: 'Je vais leur parler, moi.', r: 'Non, ils vont savoir que c\'est moi...' },
          D: { p: 'Va voir le CPE.', r: 'D\'accord.' }
        }
      }
    },

    {
      id: 'whatsapp-racisme', cat: 'discriminations', titre: 'Contenus racistes dans le groupe WhatsApp de la classe',
      tags: ['lycée'], source: BAC3,
      texte: "Un élève de seconde te signale que des contenus racistes et antisémites circulent dans le groupe WhatsApp de la classe, créé par les élèves.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu remercies l'élève, tu ne demandes pas à rejoindre le groupe ni à voir les messages, et tu alertes sans délai le CPE et le chef d'établissement, qui décideront des suites (procédure disciplinaire, signalement au procureur, information des familles).",
          fb: "Même hors de l'établissement, ces faits touchent la vie scolaire et peuvent constituer des infractions. La direction doit en être saisie, et l'élève qui signale doit être protégé." },
        { k: 'B', v: 'eviter', t: 'Tu dis que ce qui se passe sur WhatsApp ne concerne pas l\'établissement.',
          fb: "Des faits commis en ligne entre élèves peuvent avoir des suites disciplinaires dès lors qu'ils ont un lien avec la vie scolaire." },
        { k: 'C', v: 'eviter', t: 'Tu demandes à l\'élève de t\'ajouter au groupe pour surveiller.',
          fb: "Ce n'est pas ton rôle et tu exposes l'élève qui a signalé. La direction dispose des moyens d'agir." },
        { k: 'D', v: 'acceptable', t: 'Tu fais un rappel général à la classe sur le racisme en ligne.',
          fb: "La prévention est utile, mais des faits précis et graves doivent d'abord être signalés." }
      ],
      grille: {
        valeurs: 'Lutte contre le racisme et l\'antisémitisme, dignité, protection des élèves.',
        cadre: RACISME + ' ; signalement au procureur pour les infractions (article 40 du Code de procédure pénale) ; procédure disciplinaire possible.',
        immediat: 'Alerte sans délai de la direction.',
        moyen: 'Suites décidées par la direction, protection de l\'élève lanceur d\'alerte, travail éducatif.',
        acteurs: 'CPE, chef d\'établissement, référent harcèlement, familles.',
        prevention: 'Éducation aux médias et à la citoyenneté numérique.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Il y a des messages racistes dans le groupe de la classe.', t: 900 }],
        repliques: {
          A: { p: 'Merci de me le dire. Je préviens la direction tout de suite.', r: 'Ils sauront pas que c\'est moi ?' },
          B: { p: 'WhatsApp, ce n\'est pas notre affaire.', r: 'Ah bon...' },
          C: { p: 'Ajoute-moi au groupe.', r: 'Ils vont savoir que c\'est moi !' },
          D: { p: 'Je ferai un rappel à la classe.', r: 'Ça va pas suffire...' }
        }
      }
    },

    {
      id: 'moqueries-conseil-classe', cat: 'discriminations', titre: 'Un élève signale des moqueries répétées',
      tags: ['collège'], source: CPE25,
      texte: "La veille du conseil de classe, un élève de 4e te confie qu'il subit des moqueries répétées depuis des semaines. Il n'en avait parlé à personne. Des camarades d'autres classes confirment.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes et tu le remercies de sa confiance, puis tu transmets la situation au CPE et à l'équipe ressource pHARe pour qu'elle soit traitée selon le protocole ; tu en informes le professeur principal.",
          fb: "Des moqueries répétées depuis des semaines peuvent relever du harcèlement. Le protocole pHARe permet de protéger l'élève et d'agir auprès des auteurs avec méthode." },
        { k: 'B', v: 'eviter', t: 'Tu lui dis d\'en parler au conseil de classe demain.',
          fb: "Le conseil de classe n'est pas le lieu pour traiter un harcèlement, et attendre expose l'élève." },
        { k: 'C', v: 'acceptable', t: 'Tu préviens le professeur principal, qui verra quoi faire.',
          fb: "L'information circule, mais l'équipe ressource pHARe doit être saisie rapidement." },
        { k: 'D', v: 'eviter', t: 'Tu lui conseilles d\'ignorer les moqueries, elles finiront par s\'arrêter.',
          fb: "Le harcèlement s'arrête rarement de lui-même. Ce conseil isole encore plus l'élève." }
      ],
      grille: {
        valeurs: 'Protection, écoute, bien-être des élèves.',
        cadre: HARC + '.',
        immediat: 'Écoute, transmission rapide.',
        moyen: 'Protocole pHARe, suivi de l\'élève, information de la famille.',
        acteurs: 'CPE, équipe ressource pHARe, professeur principal, familles.',
        prevention: 'Faire connaître les adultes ressources et les élèves ambassadeurs.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 6, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'On se moque de moi depuis des semaines...', t: 900 }],
        repliques: {
          A: { p: 'Merci de ta confiance. Je transmets au CPE aujourd\'hui.', r: 'D\'accord. Merci.' },
          B: { p: 'Parles-en au conseil de classe demain.', r: 'Devant tout le monde ?' },
          C: { p: 'Je préviens ton professeur principal.', r: 'Ça va être réglé ?' },
          D: { p: 'Ignore-les, ça passera.', r: 'Ça dure depuis des semaines...' }
        }
      }
    },

    {
      id: 'filles-nettoyage', cat: 'discriminations', titre: 'Ce sont toujours les filles qui nettoient le matériel',
      tags: ['lycée'], source: BAC3,
      texte: "En fin de travaux pratiques, tu remarques que ce sont toujours les filles qui nettoient le matériel pendant que les garçons rangent leurs affaires et discutent.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le fais remarquer à la classe sans accuser personne, tu mets en place un roulement des tâches affiché pour tous, et tu en fais l'occasion d'un échange sur la répartition des tâches.",
          fb: "Le stéréotype s'installe sans bruit. Le rendre visible et organiser un roulement corrige la pratique et fait réfléchir." },
        { k: 'B', v: 'eviter', t: 'Tu laisses faire : les filles le font plus soigneusement.',
          fb: "C'est justement le stéréotype qu'il faut combattre." },
        { k: 'C', v: 'acceptable', t: 'Tu désignes à chaque fois des garçons pour nettoyer.',
          fb: "La situation est rééquilibrée, mais sans explication ni organisation durable, elle peut revenir." },
        { k: 'D', v: 'eviter', t: 'Tu punis les garçons pour leur comportement.',
          fb: "Une punition collective ne fait rien comprendre, et la règle de répartition n'existait pas." }
      ],
      grille: {
        valeurs: 'Égalité entre filles et garçons.',
        cadre: EGAL + ' ; punitions individualisées (circulaire du 27 mai 2014).',
        immediat: 'Rendre visible, organiser un roulement.',
        moyen: 'Échange en classe sur les stéréotypes.',
        acteurs: 'Référent égalité, collègues.',
        prevention: 'Roulement des tâches fixé dès le premier TP.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 2, groupe: [3, 8], ambiance: 'bavardage', travail: false,
        intro: [{ qui: 'cible', txt: 'C\'est encore nous qui nettoyons...', t: 900 }],
        repliques: {
          A: { p: 'Vous avez remarqué qui nettoie ? Roulement pour tout le monde.', r: 'Enfin !' },
          B: { p: 'Vous le faites mieux, les filles.', r: 'C\'est pas juste.' },
          C: { p: 'Aujourd\'hui, ce sont les garçons.', r: 'Et la prochaine fois ?' },
          D: { p: 'Les garçons, punis !', r: 'Mais personne nous a demandé !', qui: 3 }
        }
      }
    },

    // =============== BIEN-ÊTRE ET PROTECTION DE L'ÉLÈVE ===============
    {
      id: 'pas-rentrer-maison', cat: 'protection', titre: '« Je ne veux pas rentrer chez moi »',
      tags: ['lycée pro'], source: HR25,
      texte: "Un élève, d'habitude actif, est renfermé depuis quelques jours. À la fin du cours, il reste près de ton bureau et te dit à voix basse : « Je ne veux pas rentrer chez moi ce soir. »",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes à l'écart sans lui poser de questions orientées et sans lui promettre le secret, tu notes ses mots exacts, et tu alertes le jour même le chef d'établissement et l'infirmier ou l'assistant social. S'il évoque un danger pour ce soir, il ne repart pas seul.",
          fb: "Ton rôle est d'écouter et de transmettre, pas d'enquêter. Tu ne peux pas promettre le secret, mais tu peux expliquer que tu vas en parler à des personnes qui sont là pour l'aider." },
        { k: 'B', v: 'eviter', t: 'Tu lui promets de garder le secret pour préserver sa confiance.',
          fb: "Tu ne pourras pas tenir cette promesse : tu as l'obligation de transmettre." },
        { k: 'C', v: 'eviter', t: 'Tu appelles ses parents pour comprendre ce qui se passe.',
          fb: "Si le problème vient de la maison, appeler la famille peut mettre l'élève en danger." },
        { k: 'D', v: 'eviter', t: 'Tu le rassures en disant que ça va passer et qu\'il doit en parler à ses parents.',
          fb: "Cela minimise sa parole et le renvoie seul face au problème." }
      ],
      grille: {
        valeurs: 'Protection de l\'enfance, intérêt supérieur de l\'élève, écoute.',
        cadre: PROT + '.',
        immediat: 'Écoute, notes fidèles, alerte le jour même.',
        moyen: 'Suivi par l\'équipe médico-sociale, vigilance discrète en classe.',
        acteurs: 'Chef d\'établissement, infirmier, assistant social, CPE.',
        prevention: 'Faire connaître aux élèves les adultes ressources et le 119.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 0, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Je ne veux pas rentrer chez moi ce soir.', t: 900 }],
        repliques: {
          A: { p: 'Je t\'écoute. Je vais en parler à des personnes qui peuvent t\'aider.', r: 'D\'accord...' },
          B: { p: 'Promis, je ne dirai rien.', r: 'Merci...' },
          C: { p: 'Je vais appeler tes parents.', r: 'Non ! S\'il vous plaît...' },
          D: { p: 'Ça va passer, parles-en à tes parents.', r: '...' }
        }
      }
    },

    {
      id: 'lettre-idees-suicidaires', cat: 'protection', titre: 'Une lettre exprimant des idées suicidaires',
      tags: ['lycée'], source: DOC25,
      texte: "Après le départ d'un groupe, tu trouves dans l'imprimante une lettre non signée dans laquelle un élève exprime des idées suicidaires.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu ne gardes pas cette information pour toi : tu préviens immédiatement l'infirmier et le chef d'établissement en leur remettant la lettre, pour que l'élève soit identifié et pris en charge le jour même. En cas de danger imminent, on appelle le 15.",
          fb: "Toute expression d'idées suicidaires doit être prise au sérieux et transmise sans délai. L'équipe de santé et la direction savent organiser la prise en charge. Le 3114 est le numéro national de prévention du suicide." },
        { k: 'B', v: 'eviter', t: 'Tu jettes la lettre : c\'est peut-être une blague.',
          fb: "On ne prend jamais ce risque. Une lettre de ce type doit toujours être transmise." },
        { k: 'C', v: 'eviter', t: 'Tu enquêtes toi-même en comparant les écritures et en interrogeant les élèves.',
          fb: "Mener l'enquête seul fait perdre un temps précieux et expose l'élève. C'est le rôle de l'équipe." },
        { k: 'D', v: 'acceptable', t: 'Tu montres la lettre au professeur principal en fin de journée.',
          fb: "Le réflexe de transmettre est bon, mais le délai ne l'est pas : il faut alerter immédiatement l'infirmier et la direction." }
      ],
      grille: {
        valeurs: 'Protection, prise au sérieux de toute souffrance, solidarité.',
        cadre: "Devoir de protection des élèves ; procédures de l'établissement en matière de santé ; 15 (SAMU) en cas d'urgence ; 3114, numéro national de prévention du suicide.",
        immediat: 'Alerte immédiate de l\'infirmier et de la direction.',
        moyen: 'Prise en charge par l\'équipe médico-sociale, suivi de l\'élève.',
        acteurs: 'Infirmier, chef d\'établissement, médecin scolaire, psychologue de l\'Éducation nationale, assistant social.',
        prevention: 'Connaître les procédures de l\'établissement et repérer les signes de mal-être.'
      },
      scene: {
        decor: 'salle_classe', type: 'visiteur', vide: true, visiteur: { x: 60, y: 30 }, ambiance: 'silence', travail: false,
        intro: [{ qui: 'prof', txt: 'Cette lettre... il faut agir tout de suite.', t: 700 }],
        repliques: {
          A: { p: 'Voici une lettre très inquiétante trouvée à l\'instant.', r: 'Merci. On s\'en occupe maintenant.', qui: 'visiteur' },
          B: { p: 'Sûrement une blague...', r: '...', qui: 'visiteur' },
          C: { p: 'Je vais trouver qui l\'a écrite moi-même.', r: 'Attendez, il faut prévenir l\'infirmière !', qui: 'visiteur' },
          D: { p: 'J\'en parlerai ce soir.', r: 'Ce soir ? Il faut le faire maintenant.', qui: 'visiteur' }
        }
      }
    },

    {
      id: 'soupcon-stupefiants', cat: 'protection', titre: 'Tu soupçonnes un élève de consommer des stupéfiants',
      tags: ['collège', 'lycée'], source: CPE25,
      texte: "Un élève de 3e arrive souvent très fatigué, les yeux rouges, et a des difficultés de concentration. Des camarades font des allusions à une consommation de cannabis.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu partages tes observations factuelles (fatigue, comportement), sans accuser, avec le CPE et l'infirmier pour qu'une prise en charge éducative et de santé soit organisée.",
          fb: "Tu décris des faits sans poser de diagnostic. L'équipe médico-sociale peut ouvrir un dialogue et orienter vers une aide (consultations jeunes consommateurs)." },
        { k: 'B', v: 'eviter', t: 'Tu fouilles son sac à la recherche de produits.',
          fb: "Tu n'as pas le droit de fouiller un élève ou ses affaires." },
        { k: 'C', v: 'eviter', t: 'Tu l\'interroges devant la classe sur sa consommation.',
          fb: "C'est l'exposer publiquement sur la base de rumeurs, et cela ferme tout dialogue." },
        { k: 'D', v: 'acceptable', t: 'Tu lui dis en privé que tu es inquiet pour lui, sans en parler à l\'équipe.',
          fb: "La démarche est bienveillante, mais l'équipe doit être informée pour proposer une vraie aide." }
      ],
      grille: {
        valeurs: 'Protection de la santé, respect de la personne, présomption.',
        cadre: "Politique de santé de l'établissement (prévention des conduites addictives) ; pas de fouille par un enseignant.",
        immediat: 'Observations factuelles transmises.',
        moyen: 'Entretien avec l\'infirmier, information de la famille, orientation vers une consultation adaptée.',
        acteurs: 'Infirmier, CPE, médecin scolaire, famille.',
        prevention: 'Actions de prévention des conduites addictives (CESCE).'
      },
      scene: {
        decor: 'salle_classe', type: 'dormeur', cible: 7, groupe: [6, 8], ambiance: 'calme',
        intro: [{ qui: 8, txt: 'Il a encore fumé ce matin, hihi.', t: 1200 }],
        repliques: {
          A: { p: 'Je vais en parler à l\'équipe, discrètement.', r: '...' },
          B: { p: 'Montre-moi ton sac.', r: 'Vous avez pas le droit !' },
          C: { p: 'Tu fumes du cannabis, c\'est ça ?', r: 'Ouhhh !', qui: 8 },
          D: { p: 'Je m\'inquiète pour toi, tu sais.', r: 'Ça va, m\'sieur.' }
        }
      }
    },

    {
      id: 'mal-habille-hiver', cat: 'protection', titre: 'Un élève mal habillé pour l\'hiver',
      tags: ['tous niveaux'], source: BAC3,
      texte: "Depuis le début de l'hiver, un élève vient en tee-shirt, même quand il gèle. Il a froid en classe et semble souvent fatigué.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu partages ton observation avec le CPE et l'assistant social, qui pourront échanger discrètement avec l'élève et la famille et mobiliser des aides si besoin (fonds social).",
          fb: "Ce signe peut traduire une difficulté matérielle ou une négligence. L'assistant social dispose des moyens d'évaluer et d'aider, discrètement." },
        { k: 'B', v: 'eviter', t: 'Tu lui demandes devant la classe pourquoi il n\'a pas de manteau.',
          fb: "Tu l'exposes publiquement sur une possible difficulté sociale ou familiale." },
        { k: 'C', v: 'acceptable', t: 'Tu lui donnes un vieux pull à toi.',
          fb: "Le geste est généreux et règle le froid du jour, mais il ne traite pas la cause et peut gêner l'élève. L'équipe doit être informée." },
        { k: 'D', v: 'eviter', t: 'Tu ne dis rien, ce n\'est pas ton rôle.',
          fb: "Tous les personnels doivent être attentifs aux signes de difficulté des élèves." }
      ],
      grille: {
        valeurs: 'Bien-être, dignité, solidarité.',
        cadre: "Vigilance de tous les personnels ; fonds sociaux ; si négligence grave, " + PROT + '.',
        immediat: 'Observation partagée avec l\'équipe.',
        moyen: 'Entretien par l\'assistant social, aides matérielles, dialogue avec la famille.',
        acteurs: 'Assistant social, CPE, infirmier, famille.',
        prevention: 'Faire connaître les aides sociales de l\'établissement.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 10, groupe: [], ambiance: 'calme', calmeSiEchec: true,
        intro: [{ qui: 'cible', txt: 'J\'ai froid, m\'sieur...', t: 900 }],
        repliques: {
          A: { p: 'J\'en parle discrètement à l\'assistante sociale.', r: 'D\'accord...' },
          B: { p: 'Tu n\'as pas de manteau ?', r: '...' },
          C: { p: 'Tiens, prends mon pull.', r: 'Merci...' },
          D: { p: '...', r: '...' }
        }
      }
    },

    {
      id: 'eleve-isole', cat: 'protection', titre: 'Un élève toujours mis à l\'écart',
      tags: ['collège'], source: BAC3,
      texte: "Tu remarques qu'un élève est systématiquement seul, en classe comme à la récréation. Personne ne veut travailler avec lui et il ne parle presque jamais.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu en parles au professeur principal et au CPE pour croiser les observations (isolement, éventuel harcèlement), tu échanges discrètement avec l'élève, et en classe tu organises des groupes qui facilitent son intégration.",
          fb: "L'isolement peut être un signe de harcèlement ou de mal-être. Croiser les regards de l'équipe permet d'agir, et la pédagogie peut aider à recréer du lien." },
        { k: 'B', v: 'eviter', t: 'Tu laisses faire : certains élèves sont solitaires.',
          fb: "Peut-être, mais un isolement systématique mérite au moins d'être vérifié." },
        { k: 'C', v: 'eviter', t: 'Tu demandes à la classe, devant lui, pourquoi personne ne veut de lui.',
          fb: "Tu l'exposes et tu risques d'aggraver le rejet." },
        { k: 'D', v: 'acceptable', t: 'Tu imposes qu\'il soit dans un groupe à chaque activité.',
          fb: "L'intention d'inclure est bonne, mais sans échange avec l'élève et l'équipe, la cause de l'isolement reste inconnue." }
      ],
      grille: {
        valeurs: 'Bien-être, inclusion, protection.',
        cadre: HARC + ' (si l\'isolement révèle un harcèlement).',
        immediat: 'Croiser les observations.',
        moyen: 'Échange avec l\'élève, vigilance de l\'équipe, protocole pHARe si besoin.',
        acteurs: 'Professeur principal, CPE, infirmier, psychologue de l\'Éducation nationale.',
        prevention: 'Activités coopératives, élèves ambassadeurs.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 11, groupe: [], ambiance: 'bavardage', calmeSiEchec: true,
        intro: [{ qui: 10, txt: 'Je me mets pas avec lui.', t: 900 }],
        repliques: {
          A: { p: 'J\'en parle à l\'équipe, et je prépare des groupes.', r: '...merci.' },
          B: { p: 'Il aime être seul.', r: '...' },
          C: { p: 'Pourquoi personne ne veut de lui ?', r: '...' },
          D: { p: 'Tu iras dans ce groupe.', r: 'Ils veulent pas de moi...' }
        }
      }
    },

    {
      id: 'confidence-maison', cat: 'protection', titre: 'Un élève se confie sur une situation préoccupante à la maison',
      tags: ['tous niveaux'], source: CREE,
      texte: "Après un cours, une élève te confie qu'à la maison, son père crie très fort et qu'il lui arrive de la frapper « quand elle fait des bêtises ». Elle te demande de ne rien dire.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes calmement, tu lui expliques que tu ne peux pas garder le secret car tu dois la protéger, tu notes ses paroles exactes et tu alertes le jour même le chef d'établissement et l'infirmier ou l'assistant social, qui organiseront la transmission adaptée.",
          fb: "Des violences évoquées imposent d'agir. L'information préoccupante ou le signalement au procureur sont décidés avec l'équipe, selon la gravité. Ton rôle : écouter, rapporter fidèlement, transmettre sans délai." },
        { k: 'B', v: 'eviter', t: 'Tu lui promets de ne rien dire, comme elle le demande.',
          fb: "Tu ne peux pas tenir cette promesse : tu as l'obligation de transmettre pour la protéger." },
        { k: 'C', v: 'eviter', t: 'Tu lui poses beaucoup de questions précises pour vérifier ses dires.',
          fb: "Ce n'est pas ton rôle d'enquêter, et des questions orientées peuvent fragiliser une future procédure." },
        { k: 'D', v: 'eviter', t: 'Tu convoques le père pour en parler avec lui.',
          fb: "Contacter la personne mise en cause peut mettre l'élève en danger." }
      ],
      grille: {
        valeurs: 'Protection de l\'enfance, intérêt supérieur de l\'élève.',
        cadre: PROT + '.',
        immediat: 'Écoute, notes fidèles, alerte le jour même.',
        moyen: 'Transmission par l\'équipe (information préoccupante ou signalement), suivi de l\'élève.',
        acteurs: 'Chef d\'établissement, infirmier, assistant social, CPE.',
        prevention: 'Faire connaître aux élèves les adultes ressources et le 119.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 1, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Mon père me frappe parfois... ne dites rien.', t: 900 }],
        repliques: {
          A: { p: 'Je ne peux pas garder ça pour moi : je dois te protéger.', r: 'D\'accord... j\'ai peur.' },
          B: { p: 'Promis, je ne dirai rien.', r: 'Merci...' },
          C: { p: 'Quand ? Comment ? Combien de fois ?', r: 'Je sais plus...' },
          D: { p: 'Je vais parler à ton père.', r: 'Non ! Il va être furieux !' }
        }
      }
    },

    {
      id: 'travaille-la-nuit', cat: 'protection', titre: 'Un élève épuisé travaille la nuit',
      tags: ['lycée pro'], source: CREE,
      texte: "Un élève de 16 ans s'endort régulièrement en cours. Il finit par t'expliquer qu'il travaille plusieurs nuits par semaine dans un entrepôt pour aider sa famille.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu l'écoutes sans le juger, tu l'informes que tu vas en parler à l'assistant social et au CPE pour chercher des solutions, et tu transmets rapidement.",
          fb: "Le travail de nuit d'un mineur pose des questions de santé, de légalité et de réussite scolaire. L'assistant social peut évaluer la situation de la famille et mobiliser des aides." },
        { k: 'B', v: 'eviter', t: 'Tu respectes sa situation et tu le laisses dormir en cours.',
          fb: "La situation met en jeu sa santé et sa scolarité : elle ne peut pas rester sans suite." },
        { k: 'C', v: 'eviter', t: 'Tu lui dis d\'arrêter ce travail immédiatement.',
          fb: "Sans solution pour sa famille, cette injonction ne règle rien et peut le pousser à se taire." },
        { k: 'D', v: 'acceptable', t: 'Tu l\'autorises à rendre ses devoirs plus tard.',
          fb: "L'aménagement montre ta compréhension, mais il faut surtout alerter l'équipe sociale." }
      ],
      grille: {
        valeurs: 'Protection des mineurs, droit à l\'éducation, santé.',
        cadre: "Règles protectrices du travail des mineurs (Code du travail) ; " + PROT + " si l'élève est en danger.",
        immediat: 'Écoute, transmission.',
        moyen: 'Évaluation par l\'assistant social, aides financières, suivi.',
        acteurs: 'Assistant social, CPE, infirmier, famille.',
        prevention: 'Être attentif à la fatigue chronique.'
      },
      scene: {
        decor: 'salle_classe', type: 'dormeur', cible: 6, groupe: [], ambiance: 'calme',
        intro: [{ qui: 'cible', txt: 'Je travaille la nuit, pour aider ma famille...', t: 1200 }],
        repliques: {
          A: { p: 'Merci de me le dire. On va chercher des solutions avec l\'assistante sociale.', r: 'D\'accord...' },
          B: { p: 'Repose-toi alors.', r: 'Merci...' },
          C: { p: 'Arrête ce travail tout de suite.', r: 'Je peux pas...' },
          D: { p: 'Tu rendras tes devoirs plus tard.', r: 'Merci m\'sieur.' }
        }
      }
    },

    {
      id: 'pleurs-recreation', cat: 'protection', titre: 'Un élève revient de la récréation en pleurs',
      tags: ['collège'], source: CREE,
      texte: "Au retour de la récréation, un élève entre en classe en pleurs et s'assoit sans rien dire. Ses camarades le regardent.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu lances la classe sur une activité, puis tu prends un instant à l'écart pour lui demander s'il veut parler ; s'il est très bouleversé, tu le fais accompagner par un délégué à la vie scolaire ou à l'infirmerie, et tu cherches ensuite à savoir ce qui s'est passé.",
          fb: "Tu respectes sa pudeur tout en lui proposant de l'aide. L'élève ne se déplace jamais seul, et l'origine des pleurs doit être comprise : conflit, harcèlement, nouvelle familiale..." },
        { k: 'B', v: 'eviter', t: 'Tu lui demandes devant tout le monde ce qui s\'est passé.',
          fb: "Il se retrouve exposé au regard de la classe au moment où il est le plus fragile." },
        { k: 'C', v: 'acceptable', t: 'Tu le laisses se calmer seul et tu commences le cours.',
          fb: "Laisser un temps de calme peut aider, mais il faut au moins lui proposer de parler et chercher la cause." },
        { k: 'D', v: 'eviter', t: 'Tu l\'envoies seul à l\'infirmerie.',
          fb: "Un élève bouleversé ne doit pas se déplacer seul." }
      ],
      grille: {
        valeurs: 'Bien-être, écoute, protection.',
        cadre: "Obligation de surveillance ; vigilance face aux signes de harcèlement (" + HARC + ').',
        immediat: 'Proposition d\'écoute discrète, accompagnement si besoin.',
        moyen: 'Recherche de la cause, transmission au CPE.',
        acteurs: 'CPE, infirmier, professeur principal.',
        prevention: 'Être attentif aux retours de récréation et aux tensions entre élèves.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 3, groupe: [2, 4], ambiance: 'chuchotement', calmeSiEchec: true,
        intro: [{ qui: 2, txt: 'Il pleure, m\'sieur...', t: 1000 }],
        repliques: {
          A: { p: 'Tu veux qu\'on parle un moment, à l\'écart ?', r: 'Oui... à la récré, ils m\'ont...' },
          B: { p: 'Qu\'est-ce qui t\'arrive ? Dis-le à tout le monde.', r: '...' },
          C: { p: 'Calme-toi, on commence.', r: '...' },
          D: { p: 'Va à l\'infirmerie.', r: 'Tout seul ?' }
        }
      }
    },

    {
      id: 'fume-devant-lycee', cat: 'protection', titre: 'Un élève fume devant l\'entrée du lycée',
      tags: ['lycée'], source: DOC25,
      texte: "En arrivant le matin, tu vois un élève de ta classe écraser une cigarette sur le parvis, juste devant l'entrée de l'établissement.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu le salues et tu lui rappelles calmement qu'il est interdit de fumer devant l'établissement et que le mégot n'a pas sa place par terre ; tu peux en parler à l'infirmier pour des actions de prévention.",
          fb: "Une réaction simple et cohérente suffit. La prévention du tabagisme passe davantage par l'éducation à la santé que par la sanction." },
        { k: 'B', v: 'eviter', t: 'Tu fais semblant de ne pas l\'avoir vu.',
          fb: "Les élèves attendent de la cohérence des adultes, y compris aux abords de l'établissement." },
        { k: 'C', v: 'eviter', t: 'Tu le sermonnes longuement devant ses camarades.',
          fb: "Le sermon public provoque surtout de la résistance." },
        { k: 'D', v: 'acceptable', t: 'Tu lui demandes de ramasser le mégot, sans plus.',
          fb: "C'est utile pour l'environnement, mais la dimension santé n'est pas abordée." }
      ],
      grille: {
        valeurs: 'Santé, respect de l\'environnement, cohérence éducative.',
        cadre: "Interdiction de fumer dans l'établissement et à ses abords immédiats (règlement intérieur et réglementation sur le tabac) ; politique de santé de l'établissement (CESCE).",
        immediat: 'Rappel calme de la règle.',
        moyen: 'Actions de prévention avec l\'infirmier.',
        acteurs: 'Infirmier, CPE, CESCE.',
        prevention: 'Éducation à la santé, aide au sevrage pour les élèves volontaires.'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 5, groupe: [], vide: false, seul: true,
        intro: [{ qui: 'cible', txt: 'Bonjour m\'sieur...', t: 900 }],
        repliques: {
          A: { p: 'Bonjour. On ne fume pas devant le lycée, et le mégot va à la poubelle.', r: 'OK, c\'est bon.' },
          B: { p: '...', r: 'Tranquille.' },
          C: { p: 'Tu te rends compte de ce que tu fais à ta santé ?', r: 'Ça va, j\'ai compris !' },
          D: { p: 'Ramasse ce mégot.', r: 'D\'accord.' }
        }
      }
    },

    {
      id: 'images-sexuelles', cat: 'protection', titre: 'Un élève reçoit des images à caractère sexuel d\'un camarade',
      tags: ['collège', 'lycée'], source: NICE25,
      texte: "Une élève vient te voir, bouleversée : un camarade lui a envoyé des images à caractère sexuel sur son téléphone. Elle te propose de te les montrer.",
      choix: [
        { k: 'A', v: 'pertinent', t: "Tu la rassures et tu la crois, tu ne regardes pas les images et tu ne les fais pas transférer, tu lui demandes de les conserver sans les diffuser, et tu alertes immédiatement le chef d'établissement et l'infirmier ou le CPE.",
          fb: "Des images à caractère sexuel impliquant des mineurs peuvent constituer une infraction grave : on ne les regarde pas, on ne les transfère pas. La direction décide des suites, dont le signalement au procureur." },
        { k: 'B', v: 'eviter', t: 'Tu regardes les images pour évaluer la gravité.',
          fb: "Consulter ou détenir ces images est à proscrire. L'évaluation revient aux autorités compétentes." },
        { k: 'C', v: 'eviter', t: 'Tu lui conseilles de supprimer les images et d\'oublier.',
          fb: "Supprimer peut faire disparaître des éléments utiles à une procédure, et l'élève reste seule avec ce qu'elle a subi." },
        { k: 'D', v: 'eviter', t: 'Tu convoques le camarade pour lui demander des explications.',
          fb: "Agir seul peut nuire à la procédure et exposer l'élève. C'est à la direction de décider des suites." }
      ],
      grille: {
        valeurs: 'Protection des mineurs, dignité, consentement.',
        cadre: "Signalement au procureur de la République par la direction (article 40 du Code de procédure pénale) ; " + HARC + '.',
        immediat: 'Écoute, ne pas regarder ni transférer les images, alerte immédiate.',
        moyen: 'Suites décidées par la direction, accompagnement de l\'élève, information des familles.',
        acteurs: 'Chef d\'établissement, CPE, infirmier, assistant social, familles.',
        prevention: 'Éducation au consentement et aux usages numériques (EVARS, EMI).'
      },
      scene: {
        decor: 'salle_classe', type: 'interpellation', cible: 0, groupe: [], seul: true,
        intro: [{ qui: 'cible', txt: 'Il m\'a envoyé des images... vous voulez les voir ?', t: 900 }],
        repliques: {
          A: { p: 'Non, je ne les regarde pas. Garde-les, ne les diffuse pas : on prévient la direction.', r: 'D\'accord... merci.' },
          B: { p: 'Montre-moi.', r: '...' },
          C: { p: 'Supprime-les et n\'y pense plus.', r: 'Mais il va recommencer...' },
          D: { p: 'Je vais lui parler, moi.', r: 'Il va savoir que c\'est moi...' }
        }
      }
    }
  ];

  lot.forEach(s => SITUATIONS.push(s));
})();
