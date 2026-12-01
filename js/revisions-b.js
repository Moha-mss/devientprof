// Réponses réécrites (suite) : discriminations, protection, sécurité, santé.

// ===================== DISCRIMINATIONS =====================
R('note-discrimination', { d: 'salle_classe2', c: [
  ['e', "Tu réponds devant la classe que tu n'es pas raciste et que ses notes reflètent seulement son travail.", "Te défendre publiquement fait de la situation un affrontement et n'entend pas son sentiment d'injustice."],
  ['a', "Tu lui proposes de voir sa copie en fin d'heure avec les critères d'évaluation, sans en parler ensuite à l'équipe.", "L'échange est bon, mais un sentiment de discrimination qui dure doit être partagé avec le professeur principal."],
  ['p', "Tu gardes ton calme, tu proposes de reprendre la copie en fin d'heure avec les critères, tu prends au sérieux son ressenti et tu en informes le professeur principal.", "Transparence de l'évaluation, écoute du ressenti et information de l'équipe."],
  ['e', "Tu remontes un peu sa note pour apaiser la situation et éviter que l'affaire prenne de l'ampleur.", "Modifier une note sous la pression fausse l'évaluation et confirme le soupçon."]
], r: { A: ['Je ne suis pas raciste !', 'Vous criez, là.'], B: ['On regarde ta copie à la fin.', 'D\'accord.'], C: ['On reprend la copie ensemble, critère par critère.', 'OK... je veux comprendre.'], D: ['Je te remets deux points.', 'Et moi alors ?', 5] },
  suite: { t: "En reprenant la copie, tu constates que tu as oublié de compter une question réussie. Que fais-tu ?", c: [
    ['p', "Tu reconnais l'erreur, tu corriges la note et tu expliques le reste de l'évaluation avec les critères.", "Reconnaître une erreur renforce la confiance et la légitimité de tes autres notes."],
    ['e', "Tu ne dis rien pour ne pas lui donner raison sur le fond.", "Garder une note fausse est injuste et risqué."],
    ['a', "Tu corriges la note sans en parler, en la changeant directement dans le logiciel.", "La note est juste, mais lui expliquer l'erreur aurait apaisé son sentiment d'injustice."]
  ] } });

R('binome-hygiene', { c: [
  ['e', "Tu changes les binômes pour éviter que le conflit s'envenime pendant l'atelier.", "Tu valides le rejet et la moquerie."],
  ['p', "Tu recadres les moqueries et tu maintiens les binômes, puis tu parles discrètement à l'élève refusant ; séparément et avec tact, tu fais le point avec le camarade et tu sollicites l'infirmier si besoin.", "Tu protèges l'élève visé, tu tiens le cadre, et la question de l'hygiène est traitée discrètement par le bon interlocuteur."],
  ['e', "Tu maintiens les binômes et tu rappelles au camarade, devant la classe, qu'il doit faire attention à son hygiène.", "Tu humilies l'élève visé devant tout le monde."],
  ['a', "Tu maintiens les binômes et tu reprends l'atelier, sans revenir sur la remarque ni sur la situation du camarade.", "Le cadre tient, mais la moquerie et la situation du camarade restent sans suite."]
], r: { A: ['Je change les binômes.', '...', 'cible2'], B: ['Les binômes restent. Les moqueries, non.', 'Bon... d\'accord.'], C: ['Fais attention à ton hygiène.', '...', 'cible2'], D: ['On continue.', 'Pfff.'] } });

R('refus-aide-orientation', { d: 'cdi', c: [
  ['a', "Tu recadres fermement l'élève sur le moment, sans en parler ensuite à personne, puisque l'incident est clos.", "Le recadrage est juste, mais un propos homophobe doit être signalé au CPE pour une suite."],
  ['e', "Tu attribues un autre tuteur à l'élève, pour éviter de faire d'une remarque une histoire.", "Tu valides le rejet discriminatoire et tu exposes le tuteur."],
  ['e', "Tu rappelles juste qu'il faut travailler et tu laisses le tutorat se poursuivre sans relever le propos.", "Ignorer un propos homophobe le banalise."],
  ['p', "Tu signifies que ce rejet est discriminatoire, tu protèges le tuteur, puis tu reprends la situation en entretien avec le CPE et tu donnes la suite prévue par le règlement.", "Réaction immédiate, protection du tuteur, suite éducative et disciplinaire."]
], r: { A: ['C\'est inacceptable.', 'OK, OK.'], B: ['Je te trouve un autre tuteur.', '...', 'cible2'], C: ['Au travail.', 'Ils rigolent de moi...', 'cible2'], D: ['Ce rejet est discriminatoire. On en parle avec le CPE.', '...'] } });

R('bus-fille', { d: 'cour', c: [
  ['e', "Tu demandes à un autre garçon d'échanger sa place, pour que le bus puisse partir à l'heure.", "Tu valides le refus de la mixité."],
  ['p', "Tu lui demandes calmement de s'asseoir à la place restante en rappelant que la mixité est la règle, puis tu reprends la question avec lui au retour et tu informes le CPE.", "Le cadre est tenu sur le moment, et l'échange éducatif vient ensuite."],
  ['a', "Tu l'obliges à s'asseoir à la place restante, sans explication, pour que le bus parte.", "La règle est appliquée, mais sans explication le refus reviendra."],
  ['e', "Tu le laisses voyager debout dans l'allée puisqu'il refuse de s'asseoir.", "C'est dangereux et ça valide son refus."]
], r: { A: ['Tu peux échanger ta place ?', 'Bon...', 10], B: ['Assieds-toi là. La mixité, c\'est la règle.', '... OK.'], C: ['Assis. Maintenant.', 'Pfff.'], D: ['Reste debout alors.', 'Il est debout !', 'cible2'] } });

R('jugee-par-fille', { d: 'gymnase', c: [
  ['a', "Tu maintiens tes deux juges sans rien dire de plus, et tu lances le match.", "Le cadre tient, mais le propos sexiste doit être repris."],
  ['e', "Tu nommes deux garçons comme juges pour que le match puisse commencer dans le calme.", "Tu valides le sexisme."],
  ['p', "Tu maintiens tes juges, tu rappelles que le rôle est attribué selon des règles et pas selon le sexe, et tu prévois un retour sur ces propos en fin de séance.", "Tenir le choix et en faire un moment éducatif."],
  ['e', "Tu exclus du match tous les garçons qui ont protesté, pour l'exemple.", "Une punition collective et disproportionnée."]
], r: { A: ['Les juges restent.', 'Pfff.'], B: ['Bon, deux garçons alors.', '...', 'cible2'], C: ['Les juges restent. On en reparle à la fin.', 'Bon, OK.'], D: ['Vous êtes tous exclus du match.', 'C\'est abusé !', 11] } });

R('insulte-homophobe-lp', { d: 'salle_classe3', c: [
  ['e', "Tu fais comme si c'était une blague de jeu de rôle et tu laisses l'activité continuer.", "Banaliser une insulte homophobe la rend acceptable."],
  ['a', "Tu fais présenter des excuses sur le moment et tu continues l'activité, sans autre suite.", "Les excuses sont utiles, mais l'insulte doit être signalée au CPE."],
  ['p', "Tu arrêtes l'activité, tu signifies que l'insulte homophobe est inacceptable et aura une suite, tu t'assures que l'élève visé va bien, puis tu rédiges un rapport au CPE.", "Arrêt, rappel ferme, attention à la victime, signalement."],
  ['e', "Tu expliques que ce genre de propos existe en entreprise et qu'il faut apprendre à s'endurcir.", "Tu légitimes une discrimination."]
], r: { A: ['C\'est pour rire, on continue.', '...', 'cible2'], B: ['Excuse-toi.', 'Pardon...'], C: ['Stop. Ces mots sont inacceptables. Ça va, toi ?', 'Merci...', 'cible2'], D: ['En entreprise, faut s\'endurcir.', '...', 'cible2'] } });

R('propos-racistes-couloir', { d: 'couloir', c: [
  ['e', "Tu passes ton chemin : ce n'est pas ta classe à ce moment-là et la vie scolaire surveille les couloirs.", "Tout adulte doit agir face à des propos racistes, où qu'ils soient tenus."],
  ['a', "Tu fais cesser les propos et tu en reparleras à l'élève lors de ton prochain cours avec sa classe.", "Tu as agi, mais les faits doivent être signalés par écrit sans attendre."],
  ['p', "Tu interviens tout de suite, tu signifies que ces propos sont inacceptables, tu t'assures que la victime va bien et tu signales les faits par écrit au CPE et au chef d'établissement.", "Intervention, attention à la victime, signalement écrit pour la suite."],
  ['e', "Tu fais cesser les propos et tu conseilles à la victime de ne pas y faire attention.", "Tu minimises ce qu'elle subit."]
], r: { A: ['...', 'Personne dit rien...', 'cible2'], B: ['Arrête ça.', 'OK.'], C: ['Stop, c\'est inacceptable. Ça va ?', 'Merci...', 'cible2'], D: ['Ne fais pas attention.', '...', 'cible2'] } });

R('moqueries-poids', { d: 'cour', c: [
  ['a', "Tu disperses le groupe et tu demandes aux élèves d'arrêter, sans en parler ensuite à l'équipe.", "Tu fais cesser, mais la répétition doit être signalée : ce peut être du harcèlement."],
  ['p', "Tu fais cesser les moqueries, tu t'assures que l'élève visé va bien, puis tu signales la situation au CPE pour l'équipe ressource pHARe.", "La répétition peut relever du harcèlement : le protocole pHARe doit être déclenché."],
  ['e', "Tu conseilles à l'élève visé de répondre aux moqueries pour se faire respecter.", "Tu lui fais porter la responsabilité de la situation."],
  ['e', "Tu fais cesser les moqueries et tu convoques toi-même les parents des élèves moqueurs.", "La suite revient au CPE et à l'équipe ressource ; tu agis seul et hors cadre."]
], r: { A: ['Dispersez-vous.', 'C\'était pour rire.', 8], B: ['Ça s\'arrête. Ça va, toi ?', 'Merci...', 'cible2'], C: ['Réponds-leur !', '...', 'cible2'], D: ['Je vais appeler vos parents.', 'Pfff.', 8] } });

R('moqueries-handicap', { d: 'couloir', c: [
  ['e', "Tu leur dis gentiment que ce n'est pas très sympa, et tu continues vers la cantine.", "La réponse est trop faible pour des moqueries graves."],
  ['a', "Tu fais cesser et tu donnes une punition sur place, sans signaler les faits.", "La réaction est bonne, mais il faut signaler par écrit pour une suite."],
  ['e', "Tu conseilles à l'élève visé d'éviter ce couloir à l'avenir.", "C'est à lui que tu demandes de changer."],
  ['p', "Tu fais cesser tout de suite, tu signifies la gravité de ces moqueries, tu t'assures que l'élève visé va bien et tu signales par écrit au CPE.", "Réaction ferme, protection de la victime et signalement."]
], r: { A: ['C\'est pas sympa.', 'Hihi.', 2], B: ['Retenue.', 'Pour une blague ?', 2], C: ['Évite ce couloir.', '...', 'cible2'], D: ['Stop. C\'est grave. Ça va, toi ?', 'Merci...', 'cible2'] } });

R('harcelement-photo-intime', { d: 'salle_classe3', c: [
  ['p', "Tu l'écoutes, tu la crois, tu ne demandes pas à voir les messages, tu alertes le jour même le CPE et le chef d'établissement, et tu lui indiques le 3018.", "Écoute, pas de récupération de contenus, alerte immédiate, et le 3018 peut aider à faire retirer des contenus."],
  ['e', "Tu l'écoutes et tu lui demandes de te transférer les messages pour pouvoir les montrer au CPE.", "Tu n'as pas à récupérer ces contenus : la direction et les autorités s'en chargent."],
  ['a', "Tu l'écoutes et tu lui conseilles d'aller voir le CPE, sans faire toi-même le signalement.", "Le CPE est le bon relais, mais c'est à toi de transmettre ce qu'elle t'a confié."],
  ['e', "Tu l'écoutes et tu convoques les garçons concernés le lendemain pour régler l'affaire.", "Tu agis seul et tu risques d'exposer encore plus l'élève."]
], r: { A: ['Tu as bien fait de parler. J\'alerte le CPE aujourd\'hui.', 'Merci...'], B: ['Transfère-moi les messages.', 'Euh...'], C: ['Va voir le CPE.', 'Toute seule ?'], D: ['Je vais leur parler demain.', 'Ils vont savoir que c\'est moi...'] },
  suite: { t: "Le lendemain, elle te dit que les menaces continuent et qu'elle n'ose plus venir au lycée. Que fais-tu ?", c: [
    ['p', "Tu préviens à nouveau le CPE et le chef d'établissement, et tu lui rappelles qu'elle peut aussi en parler à l'infirmier ou au 3018.", "La situation s'aggrave : l'équipe doit le savoir tout de suite, et l'élève a besoin d'un soutien."],
    ['e', "Tu lui dis de patienter : le CPE s'en occupe déjà.", "Une aggravation doit être signalée, et l'élève a besoin d'être entendue."],
    ['a', "Tu en parles au professeur principal pour qu'il fasse le point.", "C'est un relais, mais le CPE et la direction doivent savoir que les menaces continuent."]
  ] } });

R('whatsapp-racisme', { d: 'cdi', c: [
  ['e', "Tu demandes à l'élève de t'ajouter au groupe WhatsApp pour que tu puisses surveiller les échanges.", "Tu n'as pas à rejoindre un groupe privé d'élèves."],
  ['a', "Tu fais un rappel général à la classe sur le racisme en ligne et ses conséquences.", "Le rappel est utile, mais les faits doivent être signalés à la direction."],
  ['p', "Tu remercies l'élève, tu ne demandes ni à rejoindre le groupe ni à voir les messages, et tu alertes sans délai le CPE et le chef d'établissement.", "La direction décide des suites : procédure disciplinaire, signalement au procureur, information des familles."],
  ['e', "Tu remercies l'élève et tu lui demandes des captures d'écran pour constituer un dossier.", "Tu n'as pas à récupérer ces contenus : c'est à la direction de décider."]
], r: { A: ['Ajoute-moi au groupe.', 'Euh...'], B: ['Je ferai un rappel à la classe.', 'C\'est tout ?'], C: ['Merci. J\'alerte la direction tout de suite.', 'D\'accord.'], D: ['Envoie-moi des captures.', 'Je vais avoir des problèmes...'] } });

R('moqueries-conseil-classe', { d: 'salle_classe2', c: [
  ['e', "Tu lui conseilles d'en parler lui-même au conseil de classe demain, par l'intermédiaire de ses délégués.", "Ce n'est pas le lieu ni le moment, et tu dois toi-même transmettre."],
  ['a', "Tu préviens le professeur principal, qui verra comment en parler au conseil de classe.", "Le professeur principal doit savoir, mais c'est le CPE et l'équipe pHARe qui traitent le harcèlement."],
  ['p', "Tu l'écoutes, tu le remercies de sa confiance, puis tu transmets au CPE et à l'équipe ressource pHARe, et tu informes le professeur principal.", "Le protocole pHARe est déclenché, l'équipe est informée."],
  ['e', "Tu lui conseilles d'ignorer les moqueries, qui finiront par s'arrêter.", "Des moqueries répétées depuis des semaines ne s'arrêtent pas seules."]
], r: { A: ['Parles-en au conseil.', 'Devant tout le monde ?'], B: ['Je préviens ton prof principal.', 'D\'accord.'], C: ['Merci de m\'en parler. Le CPE va t\'aider.', 'Merci...'], D: ['Ignore-les.', '...'] } });

R('filles-nettoyage', { d: 'labo', c: [
  ['e', "Tu laisses faire, puisque les filles nettoient souvent plus soigneusement le matériel.", "Tu entretiens un stéréotype."],
  ['a', "Tu désignes à chaque fois des garçons pour nettoyer le matériel à la fin du TP.", "Tu inverses le problème au lieu de le régler."],
  ['p', "Tu le fais remarquer à la classe sans accuser personne, tu mets en place un roulement des tâches affiché, et tu en fais l'occasion d'un échange.", "Le roulement est équitable et l'échange fait réfléchir."],
  ['e', "Tu donnes une punition aux garçons pour leur comportement en fin de TP.", "Punir sans règle annoncée ni explication est injuste."]
], r: { A: ['...', 'Comme d\'habitude.'], B: ['Les garçons nettoient.', 'Pourquoi nous ?', 3], C: ['Roulement des tâches, affiché.', 'C\'est juste.'], D: ['Punition pour les garçons.', 'C\'est abusé.', 3] } });

// ===================== PROTECTION =====================
R('pas-rentrer-maison', { d: 'salle_classe3', c: [
  ['e', "Tu lui promets de garder le secret pour préserver sa confiance, et tu lui proposes d'en reparler demain.", "On ne promet jamais le secret à un élève qui évoque un danger."],
  ['e', "Tu l'écoutes et tu appelles ses parents en fin de journée pour comprendre ce qui se passe à la maison.", "La famille est peut-être en cause : ce n'est pas à toi de la contacter."],
  ['p', "Tu l'écoutes à l'écart, sans promettre le secret ni poser de questions orientées, tu notes ses mots, et tu alertes le jour même la direction et l'assistant social ; s'il évoque un danger pour ce soir, il ne repart pas seul.", "Écoute, transmission le jour même, protection immédiate si le danger est pour ce soir."],
  ['a', "Tu l'écoutes, tu notes ses mots et tu les transmets à l'assistant social lors de sa prochaine permanence.", "Le bon acteur, mais trop tard : il ne veut pas rentrer ce soir."]
], r: { A: ['Je garderai le secret.', 'Merci...'], B: ['J\'appellerai tes parents.', 'Non !'], C: ['Je dois en parler pour te protéger. On y va ensemble.', 'D\'accord...'], D: ['J\'en parlerai à l\'assistante sociale.', 'Quand ?'] } });

R('lettre-idees-suicidaires', { d: 'infirmerie', c: [
  ['a', "Tu montres la lettre au professeur principal en fin de journée pour qu'il essaie d'identifier l'élève.", "Le temps compte : l'infirmier et la direction doivent être alertés immédiatement."],
  ['e', "Tu compares les écritures des élèves du groupe pour identifier l'auteur avant d'en parler.", "Tu perds un temps précieux et ce n'est pas ton rôle d'enquêter."],
  ['e', "Tu gardes la lettre et tu observes les élèves du groupe au prochain cours.", "Une lettre exprimant des idées suicidaires ne doit jamais attendre."],
  ['p', "Tu remets immédiatement la lettre à l'infirmier et au chef d'établissement, pour que l'élève soit identifié et pris en charge le jour même ; en cas de danger imminent, on appelle le 15.", "Alerte immédiate des bons acteurs, prise en charge le jour même."]
], r: { A: ['Je la montrerai au prof principal ce soir.', 'Ce soir ? Il faut agir maintenant.', 'visiteur'], B: ['Je compare les écritures d\'abord.', 'Non, donnez-la-moi tout de suite.', 'visiteur'], C: ['Je vais observer le groupe.', 'Vous auriez dû venir tout de suite.', 'visiteur'], D: ['Voici la lettre, trouvée à l\'instant.', 'Merci. On s\'en occupe maintenant.', 'visiteur'] } });

R('soupcon-stupefiants', { c: [
  ['e', "Tu demandes à l'élève de vider son sac pour vérifier qu'il n'a pas de produits sur lui.", "Tu n'as pas le droit de fouiller un élève."],
  ['p', "Tu partages tes observations factuelles (fatigue, comportement), sans accuser, avec le CPE et l'infirmier pour qu'une prise en charge soit organisée.", "Des faits, pas d'accusation, et les bons acteurs pour la santé et l'éducatif."],
  ['a', "Tu lui dis en privé que tu es inquiet pour lui, sans en parler à l'équipe.", "L'échange compte, mais l'infirmier et le CPE doivent savoir."],
  ['e', "Tu partages tes soupçons de consommation avec ses camarades pour savoir ce qu'ils en pensent.", "Tu exposes l'élève et tu alimentes les rumeurs."]
], r: { A: ['Vide ton sac.', 'Vous avez pas le droit !'], B: ['(discrètement) Tu as l\'air très fatigué.', 'Ouais...'], C: ['Je m\'inquiète pour toi.', 'Ça va...'], D: ['Vous savez s\'il fume ?', 'Ben oui...', 8] } });

R('mal-habille-hiver', { d: 'salle_classe2', c: [
  ['e', "Tu lui demandes devant la classe pourquoi il n'a pas de manteau, pour comprendre la situation.", "Tu exposes publiquement une difficulté peut-être sociale."],
  ['a', "Tu lui donnes discrètement un vieux pull à toi pour qu'il ait moins froid.", "Le geste est généreux, mais la cause reste entière."],
  ['p', "Tu partages ton observation avec le CPE et l'assistant social, qui échangeront discrètement avec l'élève et la famille et mobiliseront des aides si besoin.", "Les bons acteurs, la discrétion et les aides existantes (fonds social)."],
  ['e', "Tu écris un mot dans le carnet pour demander à la famille de l'habiller plus chaudement.", "Tu risques d'humilier une famille en difficulté, sans aide concrète."]
], r: { A: ['Pourquoi tu n\'as pas de manteau ?', '...'], B: ['Tiens, un pull.', 'Merci...'], C: ['(discrètement) Ça va ? Tu as froid ?', 'Un peu...'], D: ['Un mot pour tes parents.', '...'] } });

R('eleve-isole', { d: 'cdi', c: [
  ['e', "Tu laisses faire : certains élèves sont solitaires et c'est leur choix.", "L'isolement peut cacher du harcèlement."],
  ['e', "Tu demandes à la classe, devant lui, pourquoi personne ne veut travailler avec lui.", "Tu l'exposes publiquement."],
  ['a', "Tu imposes qu'il soit intégré dans un groupe à chaque activité, sans autre démarche.", "L'intention est bonne, mais il faut comprendre ce qui se passe et en parler à l'équipe."],
  ['p', "Tu en parles au professeur principal et au CPE pour croiser les observations, tu échanges discrètement avec lui, et tu organises des groupes qui facilitent son intégration.", "Repérage en équipe, échange individuel, action en classe."]
], r: { A: ['...', '...'], B: ['Pourquoi personne ne veut de lui ?', '...'], C: ['Tu iras dans ce groupe.', 'Ils veulent pas...'], D: ['(discrètement) Tu veux m\'en parler ?', 'Peut-être...'] } });

R('confidence-maison', { c: [
  ['p', "Tu l'écoutes, tu notes ses mots exacts, tu lui expliques que tu vas devoir en parler, et tu informes le jour même la direction et l'assistante sociale.", "Bon acteur, bon moment : la direction et l'assistante sociale organisent la transmission (information préoccupante ou signalement)."],
  ['e', "Tu l'écoutes, tu notes ses mots exacts, tu lui expliques que tu vas devoir en parler, et tu en parles à l'assistante sociale à sa permanence de jeudi.", "Bon acteur, mais trop tard : un enfant peut être en danger ce soir."],
  ['e', "Tu l'écoutes, tu notes ses mots exacts, tu lui expliques que tu vas devoir en parler, et tu appelles sa mère le soir même pour en savoir plus.", "La famille est peut-être en cause, et tu enquêtes toi-même."],
  ['a', "Tu l'écoutes, tu notes ses mots exacts, tu lui expliques que tu vas devoir en parler, et tu informes le jour même son professeur principal, qui fera remonter.", "L'information ralentit en passant par un intermédiaire : alerte directement la direction et l'assistante sociale."]
], r: { A: ['Je dois en parler pour te protéger.', 'D\'accord...'], B: ['J\'en parlerai jeudi.', 'Et ce soir ?'], C: ['J\'appellerai ta mère.', 'Non, il va savoir !'], D: ['Je préviens ton prof principal.', 'D\'accord.'] },
  suite: { t: "Le lendemain, l'élève te demande, inquiète : « Vous avez dit quelque chose ? Mon père va savoir ? » Que réponds-tu ?", c: [
    ['p', "Tu lui dis honnêtement que tu as transmis à des personnes dont c'est le métier de la protéger, et qu'elle peut aller voir l'assistante sociale ou l'infirmière.", "L'honnêteté entretient la confiance, et elle sait vers qui se tourner."],
    ['e', "Tu lui assures que tu n'as rien dit, pour la rassurer.", "Mentir abîme la confiance et risque de se retourner contre elle."],
    ['a', "Tu lui dis que ce n'est plus de ton ressort et qu'il faut voir l'assistante sociale.", "L'orientation est juste, mais la réponse est froide pour une élève inquiète."]
  ] } });

R('travaille-la-nuit', { d: 'salle_classe3', c: [
  ['e', "Tu respectes sa situation et tu le laisses dormir en cours quand il est trop fatigué.", "Tu renonces à sa scolarité et la situation reste inconnue de l'équipe."],
  ['e', "Tu lui dis d'arrêter immédiatement ce travail de nuit, qui est interdit à son âge.", "L'injonction ne règle rien sans aide pour sa famille."],
  ['p', "Tu l'écoutes sans le juger, tu l'informes que tu vas en parler à l'assistant social et au CPE pour chercher des solutions, et tu transmets rapidement.", "L'assistant social peut aider la famille ; la situation d'un mineur qui travaille la nuit doit être connue."],
  ['a', "Tu l'autorises à rendre ses devoirs plus tard, pour l'aider à tenir le rythme.", "C'est un aménagement, mais la cause reste entière."]
], r: { A: ['Dors, je comprends.', '...'], B: ['Arrête ce travail.', 'Et ma famille ?'], C: ['J\'en parle à l\'assistante sociale, pour t\'aider.', 'D\'accord...'], D: ['Rends tes devoirs plus tard.', 'Merci.'] } });

R('pleurs-recreation', { d: 'salle_classe2', c: [
  ['e', "Tu lui demandes devant tout le monde ce qui s'est passé à la récréation.", "Tu l'exposes devant ses camarades."],
  ['a', "Tu le laisses se calmer seul à sa place et tu commences le cours normalement.", "Tu respectes sa pudeur, mais il faut lui proposer de parler et chercher ce qui s'est passé."],
  ['e', "Tu l'envoies seul à l'infirmerie pour qu'il se calme.", "Un élève bouleversé ne se déplace pas seul."],
  ['p', "Tu lances la classe sur une activité, puis tu lui demandes à l'écart s'il veut parler ; s'il est très bouleversé, un délégué l'accompagne à la vie scolaire ou à l'infirmerie.", "Discrétion, attention, accompagnement, puis recherche de ce qui s'est passé."]
], r: { A: ['Qu\'est-ce qui t\'arrive ?', '...'], B: ['...', '...'], C: ['Va à l\'infirmerie.', 'Seul ?'], D: ['(à part) Tu veux en parler ?', 'Plus tard...'] } });

R('fume-devant-lycee', { d: 'cour', c: [
  ['e', "Tu fais semblant de ne pas l'avoir vu, puisqu'il est encore à l'extérieur de l'établissement.", "Fumer devant l'établissement est interdit, et un rappel simple fait partie de ton rôle."],
  ['p', "Tu le salues et tu lui rappelles calmement qu'il est interdit de fumer devant l'établissement et que le mégot n'a pas sa place par terre.", "Un rappel calme et proportionné, et l'infirmier peut mener des actions de prévention."],
  ['e', "Tu le sermonnes longuement devant ses camarades sur les dangers du tabac.", "Le sermon public est disproportionné."],
  ['a', "Tu lui demandes de ramasser son mégot, sans rien dire de plus.", "Le geste est bon, mais l'interdiction de fumer devant l'établissement doit être rappelée."]
], r: { A: ['...', 'Ouf.'], B: ['Bonjour. Pas de cigarette ici, et ramasse ça.', 'Bon, d\'accord.'], C: ['Le tabac, c\'est...', 'C\'est bon !'], D: ['Ramasse ça.', 'OK.'] } });

R('images-sexuelles', { d: 'salle_classe3', c: [
  ['e', "Tu acceptes de regarder les images pour évaluer la gravité avant d'en parler.", "Tu n'as pas à regarder ces images : la direction et les autorités s'en chargent."],
  ['a', "Tu la rassures et tu l'orientes vers le CPE pour qu'elle lui montre les images.", "Le CPE est un relais, mais c'est à toi d'alerter tout de suite la direction, sans faire circuler les images."],
  ['p', "Tu la crois, tu ne regardes pas les images et tu ne les fais pas transférer, tu lui demandes de les conserver sans les diffuser et tu alertes immédiatement la direction.", "Ne pas voir, ne pas transférer, conserver, alerter : la direction décidera du signalement."],
  ['e', "Tu lui conseilles de supprimer les images et d'oublier cet incident.", "Les images peuvent être des preuves ; il ne faut pas les supprimer."]
], r: { A: ['Montre-moi.', 'Euh...'], B: ['Va voir le CPE.', 'Je dois lui montrer ?'], C: ['Je te crois. Garde-les, ne les montre pas. J\'alerte la direction.', 'Merci...'], D: ['Supprime-les.', 'D\'accord...'] } });

// ===================== SÉCURITÉ =====================
R('alarme-evaluation', { c: [
  ['e', "Tu fais sortir tout le monde, puis tu restes quelques secondes dans la salle pour ramasser les copies.", "Tu dois sortir avec tes élèves : ils restent sous ta responsabilité."],
  ['p', "Tu fais sortir tout le monde immédiatement, sans affaires, avec ta liste d'élèves, porte fermée sans être verrouillée, et tu fais l'appel au point de rassemblement.", "Évacuation immédiate, sans affaires, liste en main, porte fermée, appel."],
  ['e', "Tu fais sortir tout le monde immédiatement et tu verrouilles la porte à clé derrière vous pour protéger les copies.", "On ferme la porte sans la verrouiller, pour que les secours puissent vérifier la salle."],
  ['e', "Tu attends une annonce de la vie scolaire pour savoir s'il s'agit d'un exercice avant d'évacuer.", "L'alarme est l'ordre d'évacuer, sans délai."]
], r: { A: ['Sortez, je prends les copies.', 'Vous venez pas ?', 8], B: ['On sort tout de suite, sans les affaires !', 'On y va.', 3], C: ['Sortez, je verrouille.', 'Et si quelqu\'un est resté ?', 8], D: ['Attendons de savoir.', 'Ça sent bizarre...', 8] } });

R('ppms-intrusion', { c: [
  ['e', "Tu fais sortir la classe vers le point de rassemblement, comme pour un exercice incendie.", "Évacuer sans savoir où est la menace peut exposer les élèves."],
  ['a', "Tu fermes la porte à clé et tu poursuis le cours à voix basse, lumières allumées.", "La porte fermée est un bon réflexe, mais il faut éteindre, s'éloigner des ouvertures et faire silence."],
  ['p', "Tu verrouilles ou bloques la porte, tu éteins, tu éloignes les élèves des portes et fenêtres, tu imposes le silence et les téléphones en silencieux, et tu attends les consignes.", "C'est la posture « s'enfermer, se cacher » du PPMS unifié."],
  ['e', "Tu verrouilles la porte, puis tu sors un instant dans le couloir pour voir où se trouve la menace.", "Tu t'exposes et tu laisses la classe sans adulte."]
], r: { A: ['Tout le monde dehors !', 'Il y a quelqu\'un dans le couloir ?', 9], B: ['Je ferme. On continue tout bas.', 'On reste devant la fenêtre ?', 2], C: ['Porte bloquée, lumière éteinte. Tous au fond, en silence.', '...', 2], D: ['Je vais voir.', 'Monsieur, restez !', 9] },
  amb: { A: 'agitation', B: 'chuchotement', C: 'silence', D: 'agitation' } });

R('exercice-confinement-bavard', { c: [
  ['a', "Tu lui demandes à voix basse de se taire, sans y revenir après l'exercice.", "Le calme revient, mais le sens de l'exercice et l'usage du téléphone ne sont pas repris."],
  ['e', "Tu le sermonnes à voix haute devant la classe pour qu'il comprenne la gravité.", "Tu brises toi-même le silence de l'exercice."],
  ['p', "Tu lui demandes à voix basse de cesser et de ranger son téléphone, puis tu reprends l'incident avec lui après l'exercice et tu informes le CPE.", "Recadrage sans casser le silence, échange après, information du CPE."],
  ['e', "Tu lui demandes à voix basse de ranger son téléphone, puis tu signales l'incident au CPE en fin de semaine.", "Le signalement est bon mais tardif, et l'échange avec l'élève manque."]
], r: { A: ['Chut.', 'Pfff.'], B: ['TU VAS TE TAIRE ?!', 'Chut, monsieur !', 3], C: ['(tout bas) Range ça. On en parle après.', '... OK.'], D: ['(tout bas) Range ça.', 'OK.'] },
  amb: { A: 'chuchotement', B: 'bavardage', C: 'silence', D: 'chuchotement' } });

R('coupure-tp', { d: 'atelier', c: [
  ['e', "Tu l'envoies à l'infirmerie avec un camarade et tu poursuis le TP avec le reste du groupe.", "Il faut d'abord comprimer la plaie et sécuriser l'atelier, et faire la déclaration d'accident."],
  ['p', "Tu fais arrêter le travail, tu fais asseoir le blessé et comprimer la plaie avec une compresse, tu fais prévenir l'infirmier, le 15 si ça ne s'arrête pas, puis la déclaration d'accident.", "Sécuriser, comprimer, alerter, déclarer."],
  ['a', "Tu fais comprimer la plaie et accompagner l'élève à l'infirmerie, sans autre formalité.", "Les gestes sont bons, mais tout accident doit être déclaré à la direction."],
  ['e', "Tu fais arrêter le travail et tu nettoies toi-même la plaie à l'alcool avant de poser un pansement.", "La priorité est d'arrêter le saignement par compression et de faire évaluer la plaie."]
], r: { A: ['Va à l\'infirmerie avec Inès.', 'Ça coule partout...'], B: ['On arrête tout. Assieds-toi, appuie fort.', 'D\'accord... ça va.'], C: ['Appuie, Inès t\'accompagne.', 'Merci.'], D: ['Je mets de l\'alcool.', 'Aïe, ça brûle !'] } });

R('refus-epi', { d: 'atelier', c: [
  ['a', "Tu l'obliges à mettre ses EPI tout de suite, sans explication.", "La sécurité est assurée, mais sans explication le refus reviendra."],
  ['e', "Tu le laisses travailler sans EPI, en lui demandant de faire très attention.", "Tu es responsable de la sécurité en atelier."],
  ['e', "Tu l'exclus de l'atelier pour le reste de l'année.", "Ce n'est pas une décision qui t'appartient."],
  ['p', "Tu expliques que sans EPI il ne peut pas travailler sur le poste, tu lui confies une tâche sans risque en attendant, et tu vois le DDFPT si le refus persiste.", "Pas d'EPI, pas de poste, avec une explication liée au métier."]
], r: { A: ['Mets-les, c\'est tout.', 'Pourquoi ?'], B: ['Fais attention.', 'Cool.'], C: ['Tu ne reviendras plus.', 'Et mon diplôme ?'], D: ['Sans EPI, pas de poste. Prépare le matériel.', 'Bon, je les mets.'] } });

R('bagarre-cour', { d: 'cour', c: [
  ['a', "Tu préviens la vie scolaire et tu attends qu'elle arrive pour intervenir.", "L'alerte est indispensable, mais ta voix peut déjà faire baisser la tension et disperser."],
  ['e', "Tu te places seul entre les deux élèves pour les séparer physiquement tout de suite.", "Tu risques d'être blessé et d'aggraver la situation."],
  ['p', "Tu interviens par la voix, tu appelles d'autres adultes, tu fais disperser l'attroupement, tu sépares sans te mettre en danger, puis soins et rapport.", "Ne jamais rester seul : voix, renfort, dispersion, puis rapport."],
  ['e', "Tu continues ton chemin, puisque la surveillance de la cour revient aux AED.", "Tout adulte doit agir face à un danger."]
], r: { A: ['Je vais chercher la vie scolaire.', 'Ils continuent !', 9], B: ['Arrêtez !', 'Le prof a pris un coup !', 9], C: ['STOP ! Vie scolaire ! Dispersez-vous !', '...', 'cible'], D: ['...', 'Filme, filme !', 9] },
  suite: { t: "Une vidéo de la bagarre circule déjà dans l'établissement. Que fais-tu ?", c: [
    ['p', "Tu le mentionnes dans ton rapport au chef d'établissement, qui décidera des suites (retrait, procédure, information des familles).", "La diffusion de violences filmées a des suites disciplinaires et pénales : la direction décide."],
    ['e', "Tu demandes aux élèves qui l'ont de te l'envoyer pour la joindre au rapport.", "Tu ne dois pas récupérer ni faire circuler ces images."],
    ['a', "Tu demandes en classe aux élèves de supprimer la vidéo.", "Le message est juste, mais la direction doit être informée."]
  ] } });

R('eleve-disparu-sortie', { d: 'musee', c: [
  ['e', "Tu laisses le groupe attendre dans le hall pour partir chercher l'élève dans le musée.", "Le groupe ne doit jamais rester sans encadrement."],
  ['a', "Tu attends une vingtaine de minutes en espérant qu'il revienne, avant de prévenir le lycée.", "Il peut réapparaître, mais attendre sans alerter fait perdre un temps précieux."],
  ['e', "Tu repars avec le groupe en laissant un mot à l'accueil, en pensant qu'il rentrera seul.", "Tu restes responsable de lui pendant toute la sortie."],
  ['p', "Tu gardes le groupe encadré par les autres accompagnateurs, tu essaies de le joindre, tu fais chercher avec le personnel du musée, tu préviens le chef d'établissement et le 17 si besoin.", "Groupe sécurisé, recherches, hiérarchie prévenue tout de suite, police si nécessaire."]
], r: { A: ['Attendez ici, je reviens !', 'On est tout seuls ?', 2], B: ['Attendons un peu.', 'Ça fait longtemps...', 1], C: ['Il rentrera seul.', 'On le laisse ?', 1], D: ['Tout le monde avec les accompagnateurs. J\'appelle le lycée.', 'D\'accord.', 2] } });

R('couteau-sac', { d: 'salle_classe2', c: [
  ['e', "Tu demandes à l'élève de vider son sac sur la table, devant la classe, pour vérifier.", "Tu n'as pas à fouiller un élève, et la confrontation peut mettre la classe en danger."],
  ['p', "Tu restes calme, tu gardes l'élève dans ton champ de vision et tu fais prévenir discrètement et immédiatement le CPE ou le chef d'établissement.", "Pas de précipitation, alerte immédiate : la direction dispose des moyens d'agir."],
  ['a', "Tu lui demandes à la fin de l'heure de te remettre l'objet, en privé.", "L'intention est bonne, mais la direction doit être alertée sans attendre."],
  ['e', "Tu fais prévenir discrètement sa famille par la vie scolaire pour qu'elle vienne le chercher.", "C'est à la direction de décider des suites, pas à la famille."]
], r: { A: ['Vide ton sac !', 'Touchez pas à mes affaires !'], B: ['(discrètement) Lina, porte ce mot au CPE.', 'D\'accord.', 10], C: ['Tu me donneras ce qu\'il y a dans ton sac.', 'Quoi ? Il y a rien.'], D: ['(mot) Prévenez sa famille.', '...'] },
  suite: { t: "Le CPE arrive et demande à l'élève de le suivre. L'élève refuse et s'agite. Que fais-tu ?", c: [
    ['p', "Tu laisses le CPE mener l'échange, tu gardes le calme de la classe et tu évites toute confrontation physique.", "Chacun son rôle : le CPE gère l'élève, toi la classe."],
    ['e', "Tu attrapes le sac pour le donner au CPE.", "Le geste peut provoquer une réaction violente."],
    ['a', "Tu fais sortir le reste de la classe dans le couloir, sans l'accord du CPE.", "Mettre la classe à distance peut se justifier, mais en accord avec le CPE et sous surveillance."]
  ] } });

R('produit-renverse', { d: 'labo', c: [
  ['e', "Tu fais essuyer tout de suite le produit par l'élève avec du papier absorbant.", "Manipuler un produit concentré sans protection expose encore l'élève."],
  ['a', "Tu fais rincer la main de l'élève, tu éponges la paillasse et tu reprends le TP.", "Le rinçage est le bon geste, mais il faut éloigner, aérer, consulter la fiche de sécurité et alerter."],
  ['p', "Tu fais éloigner les élèves et aérer, tu fais rincer abondamment la main à l'eau, tu consultes la fiche de données de sécurité et tu fais prévenir l'infirmier ; le 15 si un signe inquiète.", "Protéger, rincer, s'informer sur le produit, alerter."],
  ['e', "Tu fais éloigner les élèves et tu mets une crème apaisante sur la main de l'élève.", "On rince abondamment à l'eau ; on n'applique pas de produit sans avis."]
], r: { A: ['Essuie avec du papier.', 'Ça brûle encore plus !'], B: ['Rince-toi, on reprend.', 'Ça sent toujours fort...', 7], C: ['Tout le monde recule ! La main sous l\'eau.', 'Ça va mieux...'], D: ['Je mets de la crème.', 'Ça pique !'] } });

R('sort-sans-autorisation', { c: [
  ['e', "Tu cours après lui dans le couloir pour le ramener, en demandant à la classe de rester calme.", "Tu laisses toute la classe sans surveillance."],
  ['a', "Tu restes avec la classe et tu préviens la vie scolaire à la fin de l'heure.", "Le signalement est fait, mais trop tard : il doit être immédiat."],
  ['p', "Tu restes avec ta classe, tu fais prévenir immédiatement la vie scolaire en notant l'heure, puis tu rédiges un rapport et tu reprends la situation avec l'élève et le CPE.", "L'élève reste sous la responsabilité de l'établissement : la vie scolaire doit le savoir tout de suite."],
  ['e', "Tu restes avec la classe et tu laisses faire : il reviendra quand il sera calmé.", "Un élève hors de la salle sans que personne ne le sache peut se mettre en danger."]
], r: { A: ['Reviens ici !', 'Il est parti, on fait quoi ?', 2], B: ['Je préviendrai à la fin.', 'OK.', 2], C: ['Yanis, va prévenir la vie scolaire, vite.', 'J\'y vais.', 2], D: ['Il reviendra.', 'Il est sorti du lycée, je crois...', 2] } });

// ===================== SANTÉ =====================
R('mal-ventre-infirmerie', { d: 'salle_classe3', c: [
  ['e', "Tu refuses : c'est la troisième fois ce mois-ci, toujours le même jour, il veut sûrement éviter ton cours.", "Tu n'es pas en mesure d'évaluer sa douleur."],
  ['e', "Tu le laisses aller à l'infirmerie seul, avec un billet, pour ne pas priver un camarade du cours.", "Un élève qui dit avoir mal ne se déplace pas seul."],
  ['a', "Tu le laisses aller à l'infirmerie accompagné, avec un billet, sans rien signaler de plus.", "La réponse immédiate est bonne, mais la répétition mérite d'être signalée."],
  ['p', "Tu le laisses aller à l'infirmerie accompagné, avec un billet, et tu signales à l'infirmier et au professeur principal que cela se répète le même jour.", "On ne refuse pas une plainte de santé ; la répétition est une information utile pour l'équipe."]
], r: { A: ['Non, tu fais semblant.', 'Mais j\'ai vraiment mal...'], B: ['Vas-y.', 'Seul ?'], C: ['Vas-y avec Léo.', 'Merci.'], D: ['Léo t\'accompagne. J\'en parlerai à l\'infirmière.', 'Merci.'] } });

R('malaise-classe', { c: [
  ['a', "Tu envoies chercher l'infirmier et tu attends sans toucher l'élève, en éloignant la classe.", "Une personne inconsciente sur le dos peut s'étouffer : PLS et appel au 15 s'imposent."],
  ['e', "Tu fais porter l'élève jusqu'à l'infirmerie par deux camarades.", "On ne déplace pas une personne qui a fait un malaise."],
  ['p', "Tu fais éloigner les élèves, prévenir l'infirmier et appeler le 15, tu places l'élève en position latérale de sécurité et tu surveilles sa respiration.", "Inconscient qui respire : PLS, alerte au 15, surveillance."],
  ['e', "Tu lui donnes à boire de l'eau sucrée pour qu'il reprenne ses esprits.", "On ne donne jamais à boire à une personne inconsciente."]
], r: { A: ['Allez chercher l\'infirmière.', 'Il est toujours sur le dos...', 10], B: ['Portez-le à l\'infirmerie.', 'Il est lourd...', 10], C: ['Reculez. Inès, l\'infirmière ! Lucas, le 15.', 'J\'y vais !', 8], D: ['Donnez-moi de l\'eau sucrée.', 'Il avale pas...', 8] } });

R('pai-allergie', { d: 'salle_classe2', c: [
  ['p', "Tu appliques immédiatement le protocole du PAI (trousse d'urgence, traitement prévu dont l'adrénaline si elle est prescrite), tu fais appeler le 15 et prévenir l'infirmier.", "Gonflement et gêne respiratoire peuvent annoncer une réaction grave : le PAI s'applique sans attendre."],
  ['a', "Tu fais appeler l'infirmier et tu attends son arrivée en restant auprès de l'élève.", "L'alerte est bonne, mais le PAI prévoit que tu agisses tout de suite."],
  ['e', "Tu l'envoies à l'infirmerie avec un camarade, avec sa trousse d'urgence.", "La réaction peut s'aggraver en quelques minutes : le traitement se donne sur place."],
  ['e', "Tu attends quelques minutes pour voir si ça passe avant d'appeler qui que ce soit.", "Attendre peut être fatal."]
], r: { A: ['La trousse PAI, vite ! Appelle le 15 !', 'Ça va un peu mieux...'], B: ['J\'appelle l\'infirmière.', 'Vite...'], C: ['Va à l\'infirmerie avec Léa.', 'J\'arrive plus à marcher...'], D: ['Attendons.', 'Ça gonfle...'] },
  suite: { t: "Après l'arrivée des secours, des élèves disent que le gâteau a été apporté « pour fêter un anniversaire ». Que fais-tu ensuite ?", c: [
    ['p', "Tu en parles avec la direction et l'infirmier pour revoir les règles de partage de nourriture en classe et rappeler les PAI à l'équipe.", "L'incident doit servir à prévenir le suivant."],
    ['e', "Tu interdis aux élèves de fêter les anniversaires, sans en parler à personne.", "La mesure est prise seul, sans traiter le fond."],
    ['a', "Tu fais la déclaration d'accident et tu t'arrêtes là.", "La déclaration est nécessaire, mais la prévention compte aussi."]
  ] } });

R('hypoglycemie', { d: 'salle_classe3', c: [
  ['e', "Tu l'envoies seul à l'infirmerie pour prendre son sucre et faire contrôler sa glycémie.", "Il risque un malaise en chemin, seul."],
  ['p', "Tu appliques le PAI : sucre prévu tout de suite, il reste en classe sous surveillance, tu fais prévenir l'infirmier ; s'il perd connaissance, rien par la bouche, PLS et 15.", "Sucre immédiat, jamais seul ; inconscient, plus rien par la bouche."],
  ['a', "Tu lui fais prendre son sucre et tu reprends le cours sans prévenir personne.", "Le geste est le bon, mais l'infirmier doit être informé."],
  ['e', "Tu lui demandes d'attendre la récréation dans dix minutes pour manger.", "L'hypoglycémie se traite immédiatement."]
], r: { A: ['Va prendre ton sucre à l\'infirmerie.', 'J\'ai la tête qui tourne...'], B: ['Ton sucre, tout de suite. Je reste avec toi.', 'Merci... ça va mieux.'], C: ['Prends ton sucre, on continue.', 'D\'accord.'], D: ['Tu mangeras à la récré.', 'Je me sens pas bien...'] } });

R('crise-epilepsie', { c: [
  ['e', "Tu mets un objet souple entre ses dents pour qu'il ne se morde pas la langue.", "On ne met jamais rien dans la bouche."],
  ['e', "Tu le maintiens fermement au sol pour limiter les mouvements.", "On ne retient pas une personne qui convulse."],
  ['p', "Tu écartes les objets et protèges sa tête sans le retenir, tu notes l'heure, tu fais prévenir l'infirmier et appeler le 15 (ou tu suis le PAI), puis PLS après la crise.", "Protéger, chronométrer, alerter, PLS : une crise de plus de cinq minutes est une urgence absolue."],
  ['a', "Tu fais éloigner les élèves et tu envoies chercher l'infirmier.", "Utile, mais il faut aussi protéger sa tête, noter l'heure et appeler le 15."]
], r: { A: ['Passez-moi une trousse pour sa bouche !', 'Ça va lui faire mal !', 2], B: ['Aidez-moi à le tenir !', 'Il se débat trop !', 4], C: ['On dégage l\'espace. Je protège sa tête. Le 15 !', 'J\'appelle !', 2], D: ['Reculez. Allez chercher l\'infirmière.', 'J\'y vais !', 4] } });

R('crise-angoisse', { d: 'salle_classe2', c: [
  ['a', "Tu l'envoies à l'infirmerie accompagnée par une camarade, sans prévoir la suite pour l'évaluation.", "La prise en charge est bonne, mais il faut prévoir le rattrapage et signaler."],
  ['e', "Tu lui demandes de se calmer et de commencer l'évaluation comme tout le monde.", "Une crise d'angoisse ne se contrôle pas par la volonté."],
  ['e', "Tu lui indiques que si elle ne compose pas maintenant, ce sera zéro.", "Tu pénalises un problème de santé."],
  ['p', "Tu la rassures, tu l'aides à ralentir sa respiration, une camarade l'accompagne à l'infirmerie, tu proposes un rattrapage et tu en parles à l'infirmier et au professeur principal.", "Apaiser, faire accompagner, rattraper, signaler pour un suivi."]
], r: { A: ['Va à l\'infirmerie avec Léa.', 'Et le contrôle ?'], B: ['Calme-toi et commence.', 'Je peux pas...'], C: ['Sinon, c\'est zéro.', '...'], D: ['Respire avec moi. Tu composeras plus tard.', 'D\'accord... merci.'] } });

R('retour-hospitalisation', { d: 'bureau', c: [
  ['a', "Tu adaptes de toi-même tes évaluations et ton rythme, sans en parler au reste de l'équipe.", "La bienveillance est là, mais un cadre commun (PAI) protège l'élève dans toutes les matières."],
  ['e', "Tu proposes qu'il rattrape seul avec les cours de ses camarades, à son rythme.", "Il a besoin d'une organisation adaptée, pas d'une surcharge."],
  ['p', "Tu orientes la famille vers le chef d'établissement et le médecin scolaire pour un PAI, et tu participes avec l'équipe à l'adaptation de sa scolarité.", "Le PAI organise la prise en compte de la maladie ; l'équipe adapte ensuite."],
  ['e', "Tu orientes la famille vers l'assistant social, qui pourra organiser les aménagements.", "Les aménagements liés à la santé passent par le médecin scolaire et un PAI."]
], r: { A: ['J\'adapterai mes contrôles.', 'Et dans les autres matières ?', 'visiteur'], B: ['Il rattrapera avec les cours des autres.', 'Il est épuisé, vous savez.', 'visiteur'], C: ['On va mettre en place un PAI avec le médecin scolaire.', 'Merci, ça me rassure.', 'visiteur'], D: ['Voyez l\'assistante sociale.', 'Pour sa santé ?', 'visiteur'] } });

R('maladie-contagieuse', { d: 'bureau', c: [
  ['e', "Tu réponds aux parents en donnant le nom de l'élève, pour qu'ils puissent surveiller leurs enfants.", "Tu violes la confidentialité des informations de santé."],
  ['p', "Tu transmets à l'infirmier et au chef d'établissement, sans révéler l'identité de l'élève ; l'équipe de santé décide des mesures et de l'information à donner.", "Confidentialité respectée ; les mesures relèvent du médecin scolaire et des autorités sanitaires."],
  ['e', "Tu demandes à l'élève malade de rester chez lui jusqu'à nouvel ordre.", "Une éviction est une décision médicale et administrative."],
  ['a', "Tu ne réponds à aucun parent et tu ne transmets l'information à personne.", "La confidentialité est respectée, mais l'équipe de santé doit être informée."]
], r: { A: ['C\'est le petit Martin.', 'Je vais prévenir les autres parents !', 'visiteur'], B: ['L\'infirmière et la direction vous informeront.', 'D\'accord, merci.', 'visiteur'], C: ['Je lui demande de rester chez lui.', 'Vous pouvez faire ça ?', 'visiteur'], D: ['...', 'Personne ne nous répond !', 'visiteur'] } });

R('malaise-faim', { d: 'salle_classe2', c: [
  ['a', "Tu l'envoies à l'infirmerie accompagné, sans évoquer la question de la cantine avec l'équipe.", "La santé est prise en compte, mais l'information sociale ne remonte pas."],
  ['p', "Tu le fais accompagner à l'infirmerie, puis tu informes discrètement l'assistant social et le CPE, qui pourront mobiliser le fonds social pour la cantine.", "D'abord la santé, ensuite la cause, avec les bons acteurs."],
  ['e', "Tu lui dis devant la classe qu'il devrait demander une bourse.", "Tu exposes publiquement une difficulté sociale."],
  ['e', "Tu l'envoies à l'infirmerie accompagné et tu paies toi-même ses repas de la semaine.", "Le geste est généreux, mais ce n'est pas ton rôle et ce n'est pas durable."]
], r: { A: ['Va à l\'infirmerie avec Mehdi.', 'D\'accord.'], B: ['Infirmerie avec Mehdi. Et on va voir pour la cantine.', 'Merci...'], C: ['Demande une bourse !', '...'], D: ['Je te paie la cantine.', 'Je peux pas accepter...'] } });

R('saignement-nez', { d: 'salle_classe3', c: [
  ['e', "Tu lui fais pencher la tête en arrière et tu lui donnes un mouchoir.", "Le sang coule dans la gorge : on penche la tête en avant."],
  ['p', "Tu le fais asseoir, tête penchée en avant, en comprimant la narine une dizaine de minutes, tu le fais accompagner à l'infirmerie et il finira son contrôle plus tard.", "Tête en avant, compression, accompagnement, puis rattrapage."],
  ['a', "Tu l'envoies à l'infirmerie accompagné et sa copie est ramassée telle quelle.", "La prise en charge est bonne, mais il doit pouvoir finir son contrôle."],
  ['e', "Tu lui demandes de finir rapidement son contrôle avant d'aller à l'infirmerie.", "La santé passe avant l'évaluation."]
], r: { A: ['Penche la tête en arrière.', 'Ça coule dans ma gorge...'], B: ['Tête en avant, appuie là. Tu finiras après.', 'D\'accord, merci.'], C: ['Infirmerie, je ramasse ta copie.', 'Mais j\'avais pas fini...'], D: ['Finis vite.', 'Ma copie est pleine de sang...'] } });
