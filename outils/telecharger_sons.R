# Télécharge les sons d'ambiance (licence CC0) pour le site « En situation ».
# À lancer sur ton PC dans RStudio : Source (ou Ctrl+Maj+S).
# Les fichiers arrivent dans un dossier « sons » à côté de ce script
# (ou dans le répertoire de travail si le script n'est pas lancé depuis RStudio).

# ---- Installation des packages manquants ----
paquets <- c("httr2", "jsonlite")
manquants <- paquets[!paquets %in% rownames(installed.packages())]
if (length(manquants) > 0) install.packages(manquants)
library(httr2)
library(jsonlite)

# ---- Réglages ----
# Clé d'API Freesound (gratuite) : crée un compte sur freesound.org,
# puis va sur https://freesound.org/apiv2/apply et copie la « Client secret/Api key ».
# Laisse vide ("") pour ne télécharger que les sons BigSoundBank.
CLE_FREESOUND <- ""

dossier <- tryCatch(
  file.path(dirname(rstudioapi::getSourceEditorContext()$path), "sons"),
  error = function(e) file.path(getwd(), "sons")
)
dir.create(dossier, showWarnings = FALSE, recursive = TRUE)
message("Dossier de destination : ", dossier)

telecharger <- function(url, fichier) {
  dest <- file.path(dossier, fichier)
  ok <- tryCatch({
    request(url) |>
      req_user_agent("Mozilla/5.0 (en-situation, usage pédagogique)") |>
      req_timeout(120) |>
      req_perform(path = dest)
    TRUE
  }, error = function(e) { message("  ÉCHEC : ", conditionMessage(e)); FALSE })
  if (ok) message("  OK : ", fichier, " (", round(file.size(dest) / 1024), " Ko)")
  invisible(ok)
}

# ---- 1. BigSoundBank (sans compte) ----
bigsoundbank <- list(
  list(id = "2720", fichier = "bavardage_classe_fr.mp3"),   # classe de 25 élèves qui discutent en français
  list(id = "0268", fichier = "alarme_incendie.mp3"),       # alarme incendie d'établissement
  list(id = "1660", fichier = "rires_enfants.mp3")          # rires d'enfants
)
message("\nBigSoundBank :")
for (s in bigsoundbank) {
  telecharger(paste0("https://bigsoundbank.com/UPLOAD/mp3/", s$id, ".mp3"), s$fichier)
}

# ---- 2. Freesound (clé d'API nécessaire) ----
freesound <- list(
  list(id = 417041, fichier = "classe_agitee.mp3"),         # classe de lycée en salle info, élèves qui parlent
  list(id = 258094, fichier = "classe_calme.mp3"),          # classe au travail, feuilles, prof qui circule
  list(id = 35033,  fichier = "chaise_racle.mp3"),          # chaise en bois tirée sur le sol
  list(id = 217486, fichier = "sonnerie_lycee.mp3"),        # sonnerie dans un couloir d'école
  list(id = 480708, fichier = "rires_preados.mp3")          # préados qui rient et discutent
)
message("\nFreesound :")
if (CLE_FREESOUND == "") {
  message("  Pas de clé d'API : sons Freesound ignorés. Ajoute ta clé en haut du script pour les récupérer.")
} else {
  for (s in freesound) {
    infos <- tryCatch(
      request(paste0("https://freesound.org/apiv2/sounds/", s$id, "/")) |>
        req_url_query(token = CLE_FREESOUND, fields = "id,name,license,previews") |>
        req_perform() |>
        resp_body_json(),
      error = function(e) { message("  ÉCHEC infos ", s$id, " : ", conditionMessage(e)); NULL }
    )
    if (is.null(infos)) next
    message("  ", infos$name, " | licence : ", infos$license)
    telecharger(infos$previews$`preview-hq-mp3`, s$fichier)
  }
}

message("\nTerminé. Envoie le contenu du dossier « sons » dans le chat.")
