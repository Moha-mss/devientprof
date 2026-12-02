// Glossaire des sigles : affiché au survol, au toucher ou au clavier dans les fiches et les corrections.
const GLOSSAIRE = {
  AED: "Assistant d'éducation (surveillance, accompagnement des élèves)",
  AESH: "Accompagnant d'élèves en situation de handicap",
  CASNAV: "Centre académique pour la scolarisation des élèves allophones nouvellement arrivés et des enfants issus de familles itinérantes et de voyageurs",
  CESCE: "Comité d'éducation à la santé, à la citoyenneté et à l'environnement",
  CPE: "Conseiller principal d'éducation",
  CRIP: "Cellule de recueil des informations préoccupantes (département)",
  CVC: "Conseil de la vie collégienne",
  CVL: "Conseil des délégués pour la vie lycéenne",
  DASEN: "Directeur académique des services de l'Éducation nationale",
  DDFPT: "Directeur délégué aux formations professionnelles et technologiques",
  ENT: "Espace numérique de travail",
  EPI: "Équipements de protection individuelle",
  EPLE: "Établissement public local d'enseignement (collège ou lycée public)",
  EREA: "Établissement régional d'enseignement adapté",
  ESS: "Équipe de suivi de la scolarisation (élève en situation de handicap)",
  EVARS: "Éducation à la vie affective et relationnelle, et à la sexualité",
  LEA: "Lycée d'enseignement adapté",
  LGT: "Lycée général et technologique",
  MDPH: "Maison départementale des personnes handicapées",
  PAI: "Projet d'accueil individualisé (santé)",
  PAP: "Plan d'accompagnement personnalisé (troubles des apprentissages)",
  PAS: "Pôle d'appui à la scolarité",
  PFMP: "Période de formation en milieu professionnel",
  PIAL: "Pôle inclusif d'accompagnement localisé",
  PLS: "Position latérale de sécurité",
  PPMS: "Plan particulier de mise en sûreté",
  PPRE: "Programme personnalisé de réussite éducative",
  PPS: "Projet personnalisé de scolarisation (handicap)",
  PSC1: "Prévention et secours civiques de niveau 1 (formation aux premiers secours)",
  SEGPA: "Section d'enseignement général et professionnel adapté",
  ULIS: "Unité localisée pour l'inclusion scolaire",
  UPE2A: "Unité pédagogique pour élèves allophones arrivants"
};

// Entoure les sigles d'un texte déjà échappé par une balise <abbr> (texte seulement, jamais dans les attributs).
const sigles = (() => {
  const cles = Object.keys(GLOSSAIRE).sort((a, b) => b.length - a.length);
  const re = new RegExp('(^|[^A-Za-zÀ-ÿ0-9])(' + cles.join('|') + ')(?![A-Za-zÀ-ÿ0-9])', 'g');
  const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return html => String(html).replace(re, (m, avant, sigle) => avant + '<abbr title="' + attr(GLOSSAIRE[sigle]) + '" tabindex="0">' + sigle + '</abbr>');
})();

// Ouverture au toucher et au clavier
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('abbr[title]');
  document.querySelectorAll('abbr.ouvert').forEach(x => { if (x !== a) x.classList.remove('ouvert'); });
  if (a) a.classList.toggle('ouvert');
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('abbr[title]')) { e.preventDefault(); e.target.classList.toggle('ouvert'); }
  if (e.key === 'Escape') document.querySelectorAll('abbr.ouvert').forEach(x => x.classList.remove('ouvert'));
});
