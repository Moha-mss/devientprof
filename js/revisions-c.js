// Réponses réécrites (fin) : inclusion, parents et partenaires.

// ===================== INCLUSION =====================
R('adapter-evaluation-pap', { d: 'salle_classe2', c: [
  ['e', "Tu donnes la même évaluation à toute la classe, pour qu'aucun élève ne soit avantagé.", "Le PAP s'impose à l'équipe : l'équité, ce n'est pas donner la même chose à tous."],
  ['a', "Tu lui accordes un tiers temps en plus, sans modifier le sujet ni la mise en forme.", "C'est une aide, mais ce ne sont pas les adaptations prévues par son PAP."],
  ['p', "Tu prépares une version adaptée selon le PAP (mise en forme, consignes lues, exercices allégés) évaluant les mêmes compétences, et tu la remets discrètement.", "Adapter la forme sans changer les compétences évaluées, avec discrétion."],
  ['e', "Tu prépares une version adaptée selon le PAP, et tu annonces à la classe qu'il aura un sujet plus facile.", "L'adaptation est juste, mais tu la présentes comme un avantage et tu le stigmatises."]
], r: { A: ['Même sujet pour tous.', 'Je vais jamais finir...'], B: ['Tu auras plus de temps.', 'Mais j\'arrive pas à lire les consignes...'], C: ['Voici ta version, comme prévu.', 'Merci, ça m\'aide vraiment.'], D: ['Toi, tu as le sujet facile.', '...'] } });

R('premiere-seance-aesh', { d: 'salle_classe3', c: [
  ['p', "Tu prends cinq minutes avec elle : ce que prévoit le PPS, les besoins de l'élève, son rôle (accès aux apprentissages) et le tien (enseigner, évaluer), et un point régulier.", "Clarifier les rôles dès le départ permet de vraiment travailler ensemble."],
  ['e', "Tu lui confies l'élève pour la séance : elle s'en occupe et toi tu gères le reste de la classe.", "L'élève reste ton élève : tu es responsable de ses apprentissages."],
  ['e', "Tu lui demandes de s'occuper de l'élève et, quand elle peut, de surveiller aussi les élèves bavards du fond.", "Ce n'est pas sa mission."],
  ['a', "Tu lui dis de faire comme elle en a l'habitude avec cet élève, et vous verrez en fin d'heure.", "Elle a sans doute de l'expérience, mais sans échange sur la séance vous ne travaillez pas ensemble."]
], r: { A: ['Cinq minutes : son PPS, ses besoins, et nos rôles.', 'Parfait, merci.', 'visiteur'], B: ['Vous vous occupez de lui.', 'C\'est votre élève aussi...', 'visiteur'], C: ['Surveillez aussi les bavards.', 'Ce n\'est pas mon rôle.', 'visiteur'], D: ['Faites comme d\'habitude.', 'D\'accord...', 'visiteur'] } });

R('dys-copie-tableau', { d: 'salle_classe2', c: [
  ['a', "Tu lui permets de photographier le tableau avec son téléphone à la fin de chaque heure.", "Ce peut être prévu par son PAP, mais le téléphone est interdit par principe : il faut un cadre, et un support fourni reste plus simple."],
  ['e', "Tu lui demandes de s'appliquer davantage et de copier plus vite.", "Ce n'est pas une question d'effort : c'est un trouble qui demande une compensation."],
  ['p', "Tu lui fournis le cours imprimé ou sur l'ENT, tu limites la copie à l'essentiel et tu vérifies avec le professeur principal qu'un PAP est en place.", "Fournir le support est une compensation simple ; le PAP l'étend à toutes les matières."],
  ['e', "Tu demandes à un camarade de copier le cours pour lui chaque jour.", "La compensation repose durablement sur un autre élève."]
], r: { A: ['Prends une photo du tableau.', 'D\'accord.'], B: ['Applique-toi.', 'J\'y arrive pas...'], C: ['Tu auras le cours imprimé. Écoute plutôt.', 'Merci, je comprends mieux.'], D: ['Lucas copiera pour toi.', 'Encore moi ?', 11] } });

R('refus-aesh-origine', { d: 'salle_classe3', c: [
  ['e', "Tu demandes au coordonnateur qu'on lui attribue une autre AESH, pour éviter le conflit.", "Céder valide la discrimination et désavoue une professionnelle."],
  ['p', "Tu recadres les propos discriminatoires, tu soutiens l'AESH, et tu informes le CPE et le coordonnateur pour un échange avec l'élève et sa famille.", "Le motif lié aux origines ne peut pas être accepté ; l'équipe traite le refus avec la famille."],
  ['a', "Tu recadres l'élève sur ses propos, sans en parler ensuite à l'équipe.", "La réaction est juste, mais le refus doit être traité en équipe et avec la famille."],
  ['e', "Tu ignores les propos de l'élève, qui est encore jeune, et tu reprends la séance.", "Laisser passer des propos racistes ne protège ni l'AESH ni l'élève."]
], r: { A: ['On va vous trouver quelqu\'un d\'autre.', 'Après deux ans...', 'visiteur'], B: ['Ces propos sont inacceptables. On en parle avec le CPE.', '... d\'accord.', 'cible'], C: ['On ne parle pas comme ça.', 'Pfff.', 'cible'], D: ['...', '...', 'visiteur'] } });

R('refus-camarade-handicap', { d: 'cdi', c: [
  ['e', "Tu changes les groupes pour que chacun travaille avec qui il veut.", "Tu valides l'exclusion de l'élève en situation de handicap."],
  ['e', "Tu mets l'élève en fauteuil à part avec son AESH pour ne pas ralentir les autres.", "C'est l'inverse de l'inclusion."],
  ['a', "Tu maintiens le groupe sans rien dire sur le propos.", "Tu ne cèdes pas, mais le propos blessant reste sans réponse."],
  ['p', "Tu maintiens le groupe, tu signifies que ce rejet est discriminatoire, tu donnes un rôle utile à chacun et tu reviens sur le propos en fin d'heure.", "Le groupe tient, et chacun voit par l'expérience que le préjugé est faux."]
], r: { A: ['Bon, je change les groupes.', '...', 'cible2'], B: ['Tu travailleras avec ton AESH.', 'Encore tout seul...', 'cible2'], C: ['Les groupes restent.', 'Pfff.'], D: ['Le groupe reste. Et chacun aura un rôle important.', 'Bon... OK.'] } });

R('tsa-changement-edt', { d: 'couloir', c: [
  ['p', "Tu restes calme, tu lui expliques simplement et visuellement ce qui change, tu lui laisses le temps de se poser avec son AESH, et tu demandes à l'équipe de le prévenir à l'avance.", "L'imprévu déstabilise : expliquer, laisser du temps, anticiper."],
  ['a', "Tu le laisses dans le couloir le temps qu'il se calme, sans explication.", "Le temps de calme est utile, mais il ne doit pas rester seul ni sans explication."],
  ['e', "Tu insistes pour qu'il entre tout de suite, comme les autres.", "La pression aggrave la surcharge."],
  ['e', "Tu lui donnes une punition pour son refus d'entrer.", "Ce comportement est lié à son trouble."]
], r: { A: ['Regarde : aujourd\'hui, cours ici. Prends le temps.', 'D\'accord... j\'arrive.'], B: ['Reste là pour te calmer.', '...'], C: ['Entre, comme tout le monde.', 'Non ! Non !'], D: ['Tu auras une punition.', '...'] } });

R('eleve-malentendant', { d: 'salle_classe3', c: [
  ['a', "Tu parles plus fort et plus lentement pour qu'il t'entende mieux.", "Le bruit ambiant et les visages invisibles restent le vrai problème."],
  ['p', "Tu fixes pour toute la classe une règle de parole (un à la fois, face à lui), tu le places pour qu'il voie les visages, tu reformules les questions et tu recadres les moqueries.", "Les adaptations profitent à tous, et les moqueries cessent."],
  ['e', "Tu lui proposes de demander à son voisin quand il n'a pas entendu.", "Cela le rend dépendant des autres."],
  ['e', "Tu considères que son appareil auditif suffit et tu ne changes rien.", "L'appareil ne règle pas tout, surtout dans le bruit."]
], r: { A: ['(plus fort) JE DISAIS...', 'C\'est toujours le bazar...'], B: ['Un seul parle à la fois, face à tout le monde.', 'Merci, j\'entends mieux.'], C: ['Demande à ton voisin.', 'Il veut pas...'], D: ['...', '...'] } });

R('sortie-inaccessible', { d: 'salle_classe2', c: [
  ['e', "Tu maintiens la sortie et il restera au lycée ce jour-là, avec un travail.", "Exclure un élève en raison de son handicap est une discrimination."],
  ['a', "Tu prévois pour lui une activité de remplacement le même jour.", "Il reste séparé de sa classe."],
  ['e', "Tu annules la sortie en expliquant à la classe que c'est à cause de son accès.", "Tu le désignes comme responsable."],
  ['p', "Tu cherches un lieu ou un parcours accessible, ou des aménagements avec le site, avec l'enseignant référent et la famille, pour que toute la classe parte ensemble.", "Une sortie se pense pour toute la classe."]
], r: { A: ['Toi, tu resteras au lycée.', '...'], B: ['Tu auras une autre activité.', 'Tout seul ?'], C: ['On annule, à cause de l\'accès.', 'C\'est à cause de moi...'], D: ['Je cherche un parcours pour toute la classe.', 'Super, merci !'] } });

R('haut-potentiel-decroche', { d: 'salle_classe3', c: [
  ['e', "Tu lui rappelles qu'avec son potentiel, il n'a aucune excuse pour rendre des copies vides.", "Le reproche ignore les difficultés qui peuvent accompagner un haut potentiel."],
  ['a', "Tu lui donnes plus d'exercices du même type pour l'occuper quand il a fini.", "Plus de la même chose renforce l'ennui."],
  ['p', "Tu échanges avec lui sur ce qui le démotive, tu lui proposes des tâches plus ouvertes, et tu en parles au professeur principal et au psychologue de l'Éducation nationale.", "Défi intellectuel et suivi en équipe."],
  ['e', "Tu le laisses faire, puisqu'il réussira de toute façon à l'oral.", "Les copies vides montrent qu'il ne réussit pas."]
], r: { A: ['Avec ton potentiel, pas d\'excuse.', 'Vous comprenez rien.'], B: ['Fais-en dix de plus.', 'Pfff...'], C: ['J\'ai un problème plus ouvert pour toi.', 'Ah, ça c\'est intéressant !'], D: ['Fais comme tu veux.', 'Je dessine, alors.'] } });

R('parents-refusent-aide', { d: 'bureau', c: [
  ['e', "Tu expliques que l'équipe mettra le PAP en place de toute façon, dans l'intérêt de l'élève.", "Le PAP repose sur l'accord des responsables légaux."],
  ['p', "Tu recentres l'échange sur l'élève, tu expliques concrètement ce que le PAP changerait en classe sans l'étiqueter, et tu respectes leur décision tout en différenciant ton enseignement.", "Le PAP ne s'impose pas ; rassurer sur son sens est la meilleure chance d'adhésion."],
  ['e', "Tu prends le parti du parent favorable au dispositif pour faire avancer la décision.", "Entrer dans le conflit parental te fait perdre ta position."],
  ['a', "Tu acceptes le refus et tu ne fais rien de plus pour cet élève.", "Le refus se respecte, mais rien n'empêche d'adapter ton enseignement."]
], r: { A: ['On le fera quand même.', 'Vous n\'avez pas le droit !', 'visiteur'], B: ['Ce sont des adaptations en classe. C\'est vous qui décidez.', 'Vu comme ça... je vais réfléchir.', 'visiteur'], C: ['Votre ex-conjoint a raison.', 'Évidemment !', 'visiteur'], D: ['Très bien, on laisse tomber.', 'Merci.', 'visiteur'] } });

// ===================== PARENTS ET PARTENAIRES =====================
R('message-agressif-note', { d: 'salle_profs', c: [
  ['e', "Tu réponds le soir même par un message détaillé qui justifie la note, critère par critère.", "Une réponse à chaud et défensive entretient l'escalade par écrit."],
  ['a', "Tu ne réponds pas et tu attends que le parent se calme de lui-même.", "Ne pas répondre à chaud est bien, mais la direction doit savoir, surtout en cas de menace."],
  ['p', "Tu ne réponds pas à chaud, tu informes le chef d'établissement en signalant la menace, puis tu proposes par un message court un rendez-vous cadré.", "La direction est informée, la protection fonctionnelle est possible, et l'échange se fait dans un cadre."],
  ['e', "Tu ne réponds pas à chaud et tu en parles au professeur principal, qui gèrera la relation avec la famille.", "Une menace se signale au chef d'établissement, pas seulement au professeur principal."]
], r: { A: ['Je lui ai répondu hier soir, longuement.', 'Ça n\'a pas calmé les choses.', 'visiteur'], B: ['Je n\'ai rien fait.', 'Il fallait me prévenir.', 'visiteur'], C: ['Je vous transmets. Je propose un rendez-vous.', 'Bien. Je vous accompagnerai.', 'visiteur'], D: ['J\'ai vu avec le prof principal.', 'Et la menace ? Il fallait me la signaler.', 'visiteur'] },
  suite: { t: "Au rendez-vous, le parent s'excuse à moitié mais reste très tendu. Que fais-tu ?", c: [
    ['p', "Tu acceptes les excuses, tu expliques les critères de la note avec la copie, et tu proposes un moyen de suivi régulier.", "Apaiser, expliquer, construire la suite."],
    ['e', "Tu exiges des excuses écrites avant toute discussion sur la note.", "Le rendez-vous sert à renouer le dialogue ; poser une condition le bloque."],
    ['a', "Tu acceptes les excuses et tu proposes de revoir la note pour clore le sujet.", "L'apaisement est là, mais changer une note sous la pression fausse l'évaluation."]
  ] } });

R('notation-parcoursup', { d: 'salle_classe3', c: [
  ['e', "Tu refuses le rendez-vous en expliquant que la notation relève de ta liberté pédagogique.", "La liberté pédagogique n'empêche pas d'expliquer ses évaluations."],
  ['e', "Tu acceptes le rendez-vous et tu promets de remonter un peu les notes du trimestre.", "Changer les notes sous la pression fausse l'évaluation."],
  ['p', "Tu acceptes le rendez-vous, tu présentes tes critères et la progression de la classe, et tu vérifies avec l'équipe disciplinaire que la notation est harmonisée.", "Transparence des critères et cohérence d'équipe."],
  ['a', "Tu renvoies les parents vers le CPE, qui leur expliquera le fonctionnement de Parcoursup.", "Le CPE peut accompagner, mais c'est à toi d'expliquer ta notation."]
], r: { A: ['Ma notation ne se discute pas.', 'Nous irons voir le proviseur.', 'visiteur'], B: ['Je vais remonter les notes.', 'Parfait.', 'visiteur'], C: ['Voici mes critères et la progression de la classe.', 'D\'accord, nous vous écoutons.', 'visiteur'], D: ['Voyez le CPE.', 'C\'est vous qui notez, pourtant.', 'visiteur'] } });

R('attestation-separation', { d: 'bureau', c: [
  ['a', "Tu refuses de rédiger l'attestation, sans donner plus d'explication.", "Le refus est juste, mais orienter vers la direction et rappeler le cadre évite l'incompréhension."],
  ['p', "Tu refuses poliment une attestation qui prendrait parti, tu rappelles que les deux parents ont les mêmes droits d'information, et tu l'orientes vers le chef d'établissement.", "L'école reste neutre ; les deux parents ont accès aux mêmes informations, sauf décision de justice."],
  ['e', "Tu rédiges une attestation factuelle indiquant que c'est surtout lui que tu rencontres.", "Même factuelle, ton attestation serait utilisée dans le conflit : tu sortirais de ta neutralité."],
  ['e', "Tu préviens la mère de la démarche du père, pour qu'elle puisse réagir.", "Tu entres toi-même dans le conflit."]
], r: { A: ['Non.', 'Pourquoi ?', 'visiteur'], B: ['Je ne peux pas prendre parti. Voyez le proviseur.', 'Je comprends.', 'visiteur'], C: ['Je vous l\'écris.', 'Merci, ça va m\'aider.', 'visiteur'], D: ['Je vais en parler à la mère.', 'De quoi vous mêlez-vous ?', 'visiteur'] } });

R('voyage-impaye', { d: 'bureau', c: [
  ['e', "Tu acceptes leur décision : leurs enfants resteront au lycée pendant le voyage.", "Ce n'est pas un choix mais une contrainte, qui crée une inégalité."],
  ['e', "Tu lances une collecte dans la classe pour financer le voyage de ces deux élèves.", "Tu exposes publiquement la situation des familles."],
  ['p', "Tu remercies les familles et tu les orientes discrètement vers l'assistant social et le gestionnaire : fonds sociaux et financements du projet peuvent permettre la participation de tous.", "Aucun élève ne doit être exclu pour raison financière ; les aides existent."],
  ['a', "Tu proposes de payer toi-même une partie du voyage pour ces deux élèves.", "Le geste est généreux, mais ce n'est pas ton rôle ni une solution durable."]
], r: { A: ['Il restera au lycée.', 'Il va être déçu...', 'visiteur'], B: ['Je fais une collecte en classe.', 'Tout le monde va savoir...', 'visiteur'], C: ['L\'assistante sociale peut vous aider, discrètement.', 'Merci beaucoup.', 'visiteur'], D: ['Je paierai une partie.', 'Je ne peux pas accepter...', 'visiteur'] } });

R('depart-tot-sport', { d: 'salle_classe2', c: [
  ['p', "Tu expliques que tu ne peux pas autoriser seul une absence régulière, et tu l'orientes vers le CPE et le chef d'établissement, qui étudieront un éventuel aménagement.", "Une absence hebdomadaire relève de l'établissement ; des dispositifs sportifs existent."],
  ['e', "Tu acceptes, en lui donnant chaque vendredi les devoirs à rattraper.", "Tu n'as pas le pouvoir d'autoriser une absence régulière."],
  ['a', "Tu lui demandes de faire une demande écrite, sans préciser à qui.", "Le circuit est bon, mais il faut indiquer le CPE et la direction."],
  ['e', "Tu acceptes, à condition qu'il rattrape le cours avec un camarade.", "La condition ne change rien : ce n'est pas à toi d'autoriser."]
], r: { A: ['Je ne peux pas l\'autoriser seul. Voyez le CPE.', 'D\'accord, je vais le voir.', 'visiteur'], B: ['Pas de problème.', 'Merci !', 'visiteur'], C: ['Faites une demande écrite.', 'À qui ?', 'visiteur'], D: ['D\'accord, s\'il rattrape.', 'Parfait.', 'visiteur'] } });

R('parent-sortie-lycee', { d: 'cour', c: [
  ['e', "Tu discutes avec lui sur place des problèmes de comportement de son fils, pour ne pas le faire attendre.", "Tu exposes l'élève et sa famille devant d'autres personnes."],
  ['a', "Tu lui dis de prendre rendez-vous par l'ENT, sans proposer de créneau.", "Le circuit est bon, mais proposer toi-même un créneau rapide montre ta disponibilité."],
  ['p', "Tu l'accueilles poliment, tu expliques que ce n'est pas le bon lieu pour en parler sereinement, et tu proposes un rendez-vous rapide dans l'établissement.", "Un cadre approprié, et une réponse rapide qui prend la demande au sérieux."],
  ['e', "Tu lui dis que tu n'as pas le temps et tu poursuis ton chemin.", "Ignorer un parent abîme la relation école-famille."]
], r: { A: ['Votre fils est insupportable...', 'Tout le monde écoute, là !', 'visiteur'], B: ['Prenez rendez-vous par l\'ENT.', 'Bon...', 'visiteur'], C: ['Ici, ce n\'est pas l\'idéal. Demain 17 h, au lycée ?', 'D\'accord, merci.', 'visiteur'], D: ['Je n\'ai pas le temps.', 'Hé ! Je vous parle !', 'visiteur'] } });

R('desaccord-cpe', { d: 'bureau', c: [
  ['e', "Tu contestes la proposition du CPE devant l'élève, pour montrer que tu ne lâches rien.", "L'élève assiste à un conflit entre adultes et en tire profit."],
  ['p', "Tu proposes d'en discuter à deux, sans l'élève, tu exposes les faits, et tu acceptes la décision du chef d'établissement, à qui revient la sanction.", "Les désaccords se règlent à l'écart des élèves ; la sanction relève du chef d'établissement."],
  ['e', "Tu décides toi-même d'exclure l'élève de tes cours pour une semaine.", "Une exclusion de plusieurs jours est une sanction : elle ne t'appartient pas."],
  ['a', "Tu acceptes sans rien dire, mais tu décides de ne plus signaler les incidents à ce CPE.", "Tu évites le conflit, mais renoncer à signaler affaiblit le travail d'équipe."]
], r: { A: ['Vous êtes toujours trop gentil !', 'Ils se disputent, hihi.', 'cible'], B: ['Parlons-en à deux.', 'Bonne idée.', 'visiteur'], C: ['Il est exclu de mes cours une semaine.', 'Vous ne pouvez pas décider ça.', 'visiteur'], D: ['... très bien.', 'Trop facile.', 'cible'] } });

R('pfmp-sans-stage', { d: 'cdi', c: [
  ['e', "Tu lui rappelles que la recherche de stage est sa responsabilité et que sans stage, il aura zéro.", "L'équipe accompagne la recherche, et une note ne sanctionne pas une difficulté."],
  ['a', "Tu lui donnes une liste d'entreprises à appeler cette semaine.", "C'est une aide, mais un élève découragé a besoin d'accompagnement et de l'établissement."],
  ['p', "Tu fais le point sur ses démarches, tu l'aides concrètement (appels préparés, CV) et tu sollicites le bureau des entreprises et le DDFPT.", "La recherche de PFMP n'incombe pas au seul élève : l'établissement a des outils pour ça."],
  ['e', "Tu lui proposes de faire son stage chez un membre de sa famille, même dans un autre métier.", "La PFMP doit correspondre au référentiel du diplôme."]
], r: { A: ['Pas de stage, zéro.', '...'], B: ['Tiens, une liste.', 'J\'ose pas appeler...'], C: ['On regarde ensemble, et j\'alerte le bureau des entreprises.', 'Merci, je me sens moins seul.'], D: ['Va chez ton oncle.', 'Ça compte quand même ?'] } });

R('tuteur-mecontent', { d: 'entreprise', c: [
  ['p', "Tu écoutes le tuteur, tu lui demandes des faits précis, tu entends aussi l'élève, et tu proposes un échange à trois pour fixer des objectifs ; si la suite est impossible, tu vois le DDFPT.", "Des faits plutôt que des jugements, l'élève entendu, et le DDFPT décide si la PFMP s'arrête."],
  ['e', "Tu prends le parti du tuteur et tu reproches à l'élève son attitude devant lui.", "L'élève n'est pas entendu et il est humilié."],
  ['e', "Tu défends l'élève face au tuteur en lui reprochant d'être trop exigeant.", "Tu perds le lien avec l'entreprise sans avoir examiné les faits."],
  ['a', "Tu retires l'élève de l'entreprise immédiatement pour éviter que la situation s'aggrave.", "C'est parfois nécessaire, mais après avoir entendu chacun, avec le DDFPT."]
], r: { A: ['Des faits précis ? Et toi, qu\'en penses-tu ?', 'Mon bus de 7 h est souvent en retard...'], B: ['Tu me fais honte.', '...'], C: ['Vous êtes trop dur avec lui.', 'Alors gardez-le, vous !', 'visiteur'], D: ['Il part aujourd\'hui.', 'Et ma PFMP ?'] },
  suite: { t: "L'élève explique que son bus arrive après l'heure d'embauche. Que proposes-tu ?", c: [
    ['p', "Tu cherches avec le tuteur un aménagement d'horaires compatible avec la convention, et tu le fais inscrire par avenant si besoin.", "Les horaires figurent dans la convention : un avenant permet de les adapter."],
    ['e', "Tu lui demandes de partir une heure plus tôt à pied.", "La solution n'est ni réaliste ni sûre."],
    ['a', "Tu demandes au tuteur de fermer les yeux sur les retards.", "Un arrangement informel n'est pas inscrit et ne protège personne."]
  ] } });

R('tuteur-taches-hors-diplome', { d: 'salle_classe3', c: [
  ['e', "Tu lui demandes de patienter : c'est souvent comme ça au début d'un stage.", "La PFMP doit permettre d'acquérir les compétences du diplôme."],
  ['e', "Tu lui conseilles de ne plus y aller jusqu'à ce que tu trouves une autre entreprise.", "Il serait en absence injustifiée ; c'est à l'établissement d'agir."],
  ['a', "Tu notes la situation dans son évaluation de fin de stage.", "La trace est utile, mais il faut agir tout de suite."],
  ['p', "Tu contactes le tuteur pour rappeler les activités de l'annexe pédagogique, tu informes le DDFPT, et l'établissement peut mettre fin à la PFMP si rien ne change.", "La convention fixe les activités ; à défaut, l'établissement protège l'élève."]
], r: { A: ['Patiente.', 'Ça fait trois semaines...'], B: ['N\'y retourne plus.', 'Je vais avoir des absences ?'], C: ['Je le noterai.', 'Et en attendant ?'], D: ['Ce n\'est pas dans ta convention. J\'appelle ton tuteur.', 'Merci !'] } });

R('parent-menacant-reunion', { d: 'salle_classe2', c: [
  ['e', "Tu réponds sur le même ton pour montrer que tu ne te laisses pas intimider.", "L'escalade augmente le risque."],
  ['a', "Tu mets fin à l'entretien, sans en parler ensuite à la direction.", "Mettre fin est juste, mais une menace doit être signalée pour que tu sois protégé."],
  ['e', "Tu poursuis l'entretien calmement comme si de rien n'était.", "Continuer face à une menace t'expose et banalise les propos."],
  ['p', "Tu restes calme, tu mets fin à l'entretien en proposant de le reprendre avec la direction, tu ne restes pas seul, puis tu rapportes les faits par écrit au chef d'établissement.", "Ta sécurité d'abord ; la protection fonctionnelle est accordée d'office et une plainte est possible."]
], r: { A: ['C\'est vous qui allez faire attention !', 'Vous me menacez ?', 'visiteur'], B: ['L\'entretien est terminé.', 'On se reverra.', 'visiteur'], C: ['Donc, je disais...', 'Vous m\'avez entendu ?', 'visiteur'], D: ['Je mets fin à cet entretien. Nous le reprendrons avec la direction.', '... C\'est ça.', 'visiteur'] } });
